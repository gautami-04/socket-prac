# Low-Level Design (LLD)

## 1. Client-Side Design

### App.jsx

The `App` component manages the socket connection.

### Responsibilities

* Connect to the Socket.IO server.
* Listen for connection events.
* Listen for disconnection events.
* Handle connection errors.
* Disconnect and remove listeners when the component is destroyed.

### Flow

App Component
→ socket.connect()
→ "connect" event
→ Display "Socket Connected"

If connection fails:
→ "connect_error" event
→ Log error message

If connection closes:
→ "disconnect" event
→ Log disconnection

## 2. Socket Service

### socket.js

Creates and exports a reusable Socket.IO client instance.

### Configuration

* Server URL: `http://localhost:5000`
* `autoConnect`: false

The connection is manually started by the App component.

## 3. Server-Side Design

### server.js

### Modules

* Express
* CORS
* HTTP
* Socket.IO

### Responsibilities

* Create the Express application.
* Enable CORS.
* Enable JSON parsing.
* Create the HTTP server.
* Attach Socket.IO to the HTTP server.
* Handle client connections.
* Handle client disconnections.
* Start the server on port 5000.

## 4. Server Events

### connection

Triggered when a client successfully connects.

Action:

* Log the socket ID.

### disconnect

Triggered when a client disconnects.

Action:

* Log the socket ID.

## 5. API Endpoint

### GET /api/health

Purpose:
Checks whether the server is running.

Response:
`Server is running`

## 6. Error Handling

The client listens for the `connect_error` event.

When an error occurs:

* Capture the error.
* Log the error message.

## 7. Cleanup

When the React component is unmounted:

* Remove socket listeners.
* Disconnect the socket.

This prevents unnecessary connections and event listeners.

## 8. Folder Structure

socket-prac/
│
├── client/
│   └── socket/
│       ├── public/
│       └── src/
│           ├── services/
│           │   └── socket.js
│           ├── App.jsx
│           ├── App.css
│           ├── index.css
│           └── main.jsx
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md

## 9. Sequence Flow

User
↓
React App
↓
socket.connect()
↓
Socket.IO Client
↓
Socket.IO Server
↓
connection event
↓
Server logs socket ID
↓
Client receives connection confirmation

On disconnect:

Client
↓
disconnect
↓
Socket.IO Server
↓
disconnect event
↓
Server logs socket ID
