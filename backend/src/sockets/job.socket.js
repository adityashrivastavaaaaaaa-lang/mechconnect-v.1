const Job = require('../models/Job.model');

module.exports = (io, socket) => {
    // Helper validation function
    const isValidTransition = (from, to) => {
        const allowed = {
            'PENDING': ['ASSIGNED', 'CANCELLED'],
            'ASSIGNED': ['EN_ROUTE', 'CANCELLED'],
            'EN_ROUTE': ['ARRIVED', 'CANCELLED'],
            'ARRIVED': ['IN_PROGRESS', 'CANCELLED'],
            'IN_PROGRESS': ['COMPLETED', 'FAILED'],
            'COMPLETED': [],
            'CANCELLED': [],
            'FAILED': []
        };
        return allowed[from]?.includes(to);
    };

    // 1. Join Job Room
    socket.on('JOIN_JOB', ({ jobId }) => {
        if (!jobId) return;
        socket.join(`job:${jobId}`);
        console.log(`📡 [${socket.id}] Joined Room: job:${jobId}`);
    });

    // 2. Accept Job (Partner)
    socket.on('ACCEPT_JOB', async ({ jobId, partnerId }) => {
        try {
            console.log(`🤝 Accept Job Request: ${jobId}`);
            const job = await Job.findById(jobId);
            if (!job) return;

            // Race condition check / Already taken check
            if (job.status !== 'PENDING') {
                socket.emit('ERROR', { message: 'Job already taken or invalid' });
                return;
            }

            job.status = 'ASSIGNED';
            job.partnerId = partnerId;
            // Also update timeline
            job.timeline.push({ status: 'ASSIGNED', timestamp: new Date() });

            await job.save();

            // Broadcast to Room (Customer + Partner + Admin)
            io.to(`job:${jobId}`).emit('JOB_ASSIGNED', job);

            // Also notify Admin globally (if they are not in the room yet)
            io.to('admin_room').emit('JOB_ASSIGNED_GLOBAL', job);

            console.log(`✅ Job ${jobId} assigned to ${partnerId}`);
        } catch (err) {
            console.error('Accept Job Error:', err);
        }
    });

    // 3. Live Location Sync
    socket.on('PARTNER_LOCATION', async ({ jobId, lat, lng }) => {
        // Broadcast immediately for speed
        io.to(`job:${jobId}`).emit('LOCATION_UPDATE', { lat, lng });

        // Update DB (Debounce this in production, but here we do simple update)
        try {
            // We use updateOne for speed, avoiding full document load
            await Job.updateOne({ _id: jobId }, {
                $set: { 'location': { lat, lng, address: '' } } // partial update
                // Note: Address usually comes from geocoding, here just updating coords
            });
        } catch (err) {
            console.error('Location Update Error:', err);
        }
    });

    // 4. Status Updates
    socket.on('UPDATE_STATUS', async ({ jobId, status }) => {
        try {
            const job = await Job.findById(jobId);
            if (!job) return;

            if (!isValidTransition(job.status, status)) {
                console.warn(`⚠️ Invalid Transition: ${job.status} -> ${status}`);
                socket.emit('ERROR', { message: `Cannot transition from ${job.status} to ${status}` });
                return;
            }

            job.status = status;
            job.timeline.push({ status: status, timestamp: new Date() });
            await job.save();

            // Emit single source event
            io.to(`job:${jobId}`).emit('STATUS_CHANGED', status);

            if (status === 'COMPLETED') {
                io.to(`job:${jobId}`).emit('JOB_COMPLETED', job);
            }
        } catch (err) {
            console.error('Status Update Error:', err);
        }
    });

    // 5. Resync / Reconnect
    socket.on('SYNC_STATE', async ({ jobId }) => {
        try {
            const job = await Job.findById(jobId);
            if (job) {
                socket.join(`job:${jobId}`); // Ensure re-joined
                socket.emit('STATE_SNAPSHOT', job);
                console.log(`🔄 Synced state for ${jobId}`);
            }
        } catch (err) {
            console.error('Sync Error:', err);
        }
    });
};
