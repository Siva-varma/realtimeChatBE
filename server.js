import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import initSocket from "./src/socket/socket.server.js";
import http from 'http';

const httpServer = http.createServer(app);

initSocket(httpServer);

const PORT = process.env.PORT || 5000;

await connectDB();
  

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
