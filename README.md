# ChatFree LAN App

A lightweight real-time local area network (LAN) chat application built with **React**, **Node.js**, **Express**, **Socket.IO**, and **MongoDB**.

## Project Structure

```text
ChatFree-LAN-App/
├── client/          # React frontend (Socket.IO client)
├── server/          # Express + Socket.IO backend (binds to 0.0.0.0:5000)
├── .gitignore
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally on `127.0.0.1:27017`

## Getting Started

### 1. Start the Backend Server

```bash
cd server
npm install
npm start
```

The server listens on `0.0.0.0:5000` so any device on the same Wi-Fi/LAN can connect.

### 2. Start the Frontend Client

```bash
cd client
npm install
npm start
```

Open `http://localhost:3000` on the host machine, or `http://<HOST_LAN_IP>:3000` from another device on the same network.

> **Tip:** The client automatically connects to `http://<current-hostname>:5000`. To override this, set `REACT_APP_SERVER_URL` in `client/.env`.
