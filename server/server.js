const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const dotenv = require("dotenv").config();
const { errorHandler } = require("./middleware/errorMiddleware");
const connectDB = require("./config/db");
const port = process.env.PORT || 5000;

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/conversations", require("./routes/chatRoutes"));

app.use(errorHandler);

io.on("connection", (socket) => {
    console.log("a user connected");

    socket.on("joinRoom", (conversationId) => {
        socket.join(conversationId);
    });

    socket.on("sendMessage", (data) => {
        // Save message to database
        // ...

        // Broadcast message to room
        io.to(data.conversationId).emit("receiveMessage", data.message);
    });

    socket.on("disconnect", () => {
        console.log("user disconnected");
    });
});

server.listen(port, () => console.log(`Server started on port ${port}`));
