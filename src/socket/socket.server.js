import cookie from "cookie";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import userModel from "../models/auth.model.js";

function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  io.use(async (socket, next) => {
    const rawCookie = socket.handshake.headers?.cookie || "";
    const cookies = cookie.parse(rawCookie);
    let token = cookies.token;

    if (!token && rawCookie && !rawCookie.includes("=")) {
      token = rawCookie;
    }

    if (!token) {
      token = socket.handshake.auth?.token || socket.handshake.query?.token;
    }

    if (!token) {
      return next(new Error("Authentication error: No token provided"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await userModel.findById(decoded.id);
      socket.user = user;
      next();
    } catch (err) {
      return next(new Error("Authentication error: Invalid token"));
    }
  });

  const onlineUsers = new Map();

  io.on("connection", (socket) => {
    const userId = socket.user._id?.toString() || socket.user.id;
    onlineUsers.set(userId, socket.id);

    console.log(
      `A user connected with ID: ${socket.id} and name: ${socket.user.name}`,
    );
    io.emit("userConnected", { id: socket.id, name: socket.user.name, userId });

    socket.on("sendMessage", (message, receiverId) => {
      const payload = {
        fromId: userId,
        fromName: socket.user.name,
        message,
        timestamp: new Date(),
      };

      if (receiverId) {
        const receiverSocketId = onlineUsers.get(receiverId);
        if (receiverSocketId) {
          socket.to(receiverSocketId).emit("receiveMessage", payload);
          return;
        }
      }

      socket.broadcast.emit("receiveMessage", payload);
    });

    socket.on("disconnect", () => {
      onlineUsers.delete(userId);
      console.log(
        `A user disconnected with ID: ${socket.id} and name: ${socket.user.name}`,
      );
    });
  });
}

export default initSocket;
