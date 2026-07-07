const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows frontend and backend to talk without security blocks
app.use(express.json()); // Allows your server to read incoming chat data

// Create an HTTP server to wrap our Express engine
const server = http.createServer(app);

// Attach Socket.io to the server for instant two-way LAN chatting
const io = new Server(server, {
    cors: {
        origin: "*", // Allows any phone or laptop on your home Wi-Fi to connect
        methods: ["GET", "POST"]
    }
});

// Connect your code directly to your local MongoDB engine
mongoose.connect('mongodb://127.0.0.1:27017/lanChatDB')
    .then(() => console.log("📦 Connected to local MongoDB successfully!"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// What happens when a user opens the chat app
io.on('connection', (socket) => {
    console.log(`👤 New device connected to LAN chat: ${socket.id}`);

    // Listen for incoming chat messages from anyone
    socket.on('send_message', (data) => {
        console.log("💬 Received Message:", data);
        // Broadcast the message instantly to everyone else on the Wi-Fi
        socket.broadcast.emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log(`❌ Device disconnected: ${socket.id}`);
    });
});

// Open up the server to the whole network
const PORT = 5000;
server.listen(PORT, '0.0.0.0', () => {
    // '0.0.0.0' forces the server to listen to your router, not just your own keyboard
    console.log(`🚀 Chat Server running over LAN on port ${PORT}`);
});