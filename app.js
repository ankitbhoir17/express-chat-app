const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static("public"));

// example users routes
const usersRouter = require("./routes/users");
app.use("/users", usersRouter);

app.get("/api", (req, res) => {
  res.json({ message: "Express API is working" });
});

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});