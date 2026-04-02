const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// simple test route
app.get('/api/health', (req, res) => {
  res.send("Server is running ");
});

//  create HTTP server
const httpServer = http.createServer(app);

//  attach socket.io
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

//  socket connection
io.on('connection', (socket) => {
  console.log("User connected:", socket.id);

  socket.on('disconnect', () => {
    console.log("User disconnected:", socket.id);
  });
});

// start server
const PORT = 5000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});