const { Server } = require('socket.io');

let io;

const initSocket = (server, corsOptions) => {
    io = new Server(server, { cors: corsOptions });

    io.on('connection', (socket) => {
        console.log('🔌 New Client Connected:', socket.id);

        socket.on('disconnect', () => {
            console.log('❌ Client Disconnected:', socket.id);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

module.exports = { initSocket, getIO };
