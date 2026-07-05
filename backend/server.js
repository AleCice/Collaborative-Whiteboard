const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all for simplicity in this MVP
    methods: ["GET", "POST"]
  }
});

// In-memory store for the rooms.
// state structure: { [roomId]: { [pageId]: { elements: [] } } }
// 🛡️ Security Fix: Using Map to prevent prototype pollution via arbitrary keys
const roomsData = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', (roomId) => {
    // 🛡️ Security Fix: Prevent DoS by validating roomId type
    if (typeof roomId !== 'string') return;

    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);

    if (!roomsData.has(roomId)) {
      roomsData.set(roomId, new Map()); // initialize room
    }

    // Send current state to the user who just joined
    const roomStateMap = roomsData.get(roomId);
    // Convert Map back to object for client compatibility
    socket.emit('room-state', Object.fromEntries(roomStateMap));
  });

  socket.on('update-room-state', (payload) => {
    // 🛡️ Security Fix: Prevent DoS by validating payload before destructuring
    if (!payload || typeof payload !== 'object') return;
    const { roomId, pageId, elements } = payload;

    // 🛡️ Security Fix: Validate inputs
    if (typeof roomId !== 'string' || typeof pageId !== 'number' && typeof pageId !== 'string') {
      return;
    }

    if (!roomsData.has(roomId)) {
      roomsData.set(roomId, new Map());
    }
    const roomPages = roomsData.get(roomId);

    if (!roomPages.has(pageId)) {
      roomPages.set(pageId, { elements: [] });
    }

    // Update server state
    roomPages.get(pageId).elements = elements;

    // Broadcast to everyone else in the room
    socket.to(roomId).emit('room-state-updated', { pageId, elements });
  });

  socket.on('clear-page', (payload) => {
     // 🛡️ Security Fix: Prevent DoS by validating payload before destructuring
     if (!payload || typeof payload !== 'object') return;
     const { roomId, pageId } = payload;

     if (typeof roomId !== 'string' || typeof pageId !== 'number' && typeof pageId !== 'string') {
         return;
     }

     const roomPages = roomsData.get(roomId);
     if (roomPages && roomPages.has(pageId)) {
         roomPages.get(pageId).elements = [];
         io.to(roomId).emit('page-cleared', { pageId });
     }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
