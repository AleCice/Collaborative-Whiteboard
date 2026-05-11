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
const roomsData = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);

    if (!roomsData[roomId]) {
      roomsData[roomId] = {}; // initialize room
    }

    // Send current state to the user who just joined
    socket.emit('room-state', roomsData[roomId]);
  });

  socket.on('update-room-state', ({ roomId, pageId, elements }) => {
    if (!roomsData[roomId]) {
      roomsData[roomId] = {};
    }
    if (!roomsData[roomId][pageId]) {
      roomsData[roomId][pageId] = { elements: [] };
    }

    // Update server state
    roomsData[roomId][pageId].elements = elements;

    // Broadcast to everyone else in the room
    socket.to(roomId).emit('room-state-updated', { pageId, elements });
  });

  socket.on('clear-page', ({ roomId, pageId }) => {
     if (roomsData[roomId] && roomsData[roomId][pageId]) {
         roomsData[roomId][pageId].elements = [];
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
