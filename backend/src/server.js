const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { PORT, FRONTEND_URL } = require('./config/env');
const connectDB = require('./config/db');
const { initSocket } = require('./config/socket');

// Initialize App
const app = express();
const server = http.createServer(app);

// Connect Database
connectDB();

// Middleware
app.use(express.json());

const allowedOrigins = [
    FRONTEND_URL,
    "https://mechconnect-v-1.vercel.app",
    "http://localhost:5173",
    "http://localhost:5001"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

app.use(helmet());
app.use(morgan('dev'));

// Socket.io
const io = initSocket(server, {
    origin: allowedOrigins,
    methods: ["GET", "POST"]
});

// Import Routes
const authRoutes = require('./routes/auth.routes');
const customerRoutes = require('./routes/customer.routes');
const partnerRoutes = require('./routes/partner.routes');
const adminRoutes = require('./routes/admin.routes');
const pricingRoutes = require('./routes/pricing.routes');
const jobRoutes = require('./routes/job.routes');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/services', customerRoutes);
app.use('/api/partner', partnerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pricing', pricingRoutes);
app.use('/api/jobs', jobRoutes);

const path = require('path');

// ... imports ...

app.use('/api/jobs', jobRoutes);

// --------------------------
// Deployment: Serve Frontend
// --------------------------
const __dirname1 = path.resolve();

if (process.env.NODE_ENV === 'production') {
    // Serve static files from frontend build
    app.use(express.static(path.join(__dirname1, '../frontend/dist')));

    // Handle React Routing (return index.html for any non-API route)
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname1, '../frontend/dist', 'index.html'));
    });
} else {
    app.get('/', (req, res) => res.send('MechConnect Backend Running (Dev Mode)'));
}

// Socket modular loading
// ...
const pricingSocket = require('./sockets/pricing.socket');
const jobSocket = require('./sockets/job.socket');

io.on('connection', (socket) => {
    // Load per-socket logic
    pricingSocket(io, socket);
    jobSocket(io, socket);

    socket.on('JOIN_ADMIN', () => {
        socket.join('admin_room');
        console.log(`👨‍💻 Admin joined global room: ${socket.id}`);
    });

    socket.on('join_room', (room) => {
        socket.join(room);
        console.log(`User ${socket.id} joined room: ${room}`);
    });
});

// Start Server
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
