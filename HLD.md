# High-Level Design (HLD)

## 1. System Overview

The system is a client-server application that uses Socket.IO for real-time communication.

The frontend is built using React and Vite. The backend is built using Node.js, Express.js and Socket.IO.

## 2. Architecture

React Client
|
| Socket.IO Connection
↓
Socket.IO Server
|
↓
Express.js / Node.js

## 3. Components

### Client

* React application
* Socket.IO client
* Connection management
* Connection status display

### Server

* Express.js application
* HTTP server
* Socket.IO server
* CORS configuration
* Connection and disconnection handling
* Health-check API

## 4. Data Flow

1. User opens the React application.
2. React loads the App component.
3. The socket client connects to the server at port 5000.
4. Socket.IO establishes a real-time connection.
5. Server receives the connection event.
6. Server logs the connected socket ID.
7. Client displays "Socket Connected".
8. If the connection is closed, the server detects the disconnect event.
9. If an error occurs, the client logs the connection error.

## 5. API

### Health Check

Method: GET

Endpoint:
/api/health

Response:
Server is running

## 6. Communication

Socket.IO is used for bidirectional real-time communication between the client and server.

## 7. Technology Stack

* React + Vite
* Node.js
* Express.js
* Socket.IO
* socket.io-client
* JavaScript
