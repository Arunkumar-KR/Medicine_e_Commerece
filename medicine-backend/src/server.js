
require("dotenv").config();
const express = require("express");

const cors = require("cors");
// UPDATED 
// importing http server

const http = require("http");
// UPDATED 
// importing socket.io

const { Server } = require("socket.io");

const authRoutes =
require("./routes/authRoutes");

const medicineRoutes =
require("./routes/medicineRoutes");

const cartRoutes =
require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
// middleware
app.use(cors());


app.use(express.json());
// home route
app.get("/", async (req, res) => {

    res.json({

        message:
        "Welcome to the Medicine API"

    });

});

// routes
app.use("/auth", authRoutes);

app.use("/medicines", medicineRoutes);
app.use("/payment", paymentRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);
app.use("/admin", adminRoutes);
// UPDATED 
// create HTTP server

const server = http.createServer(app);
// UPDATED 
// create socket.io server

const io = new Server(server, {

    cors: {

        origin: "http://localhost:5173",

        methods: ["GET", "POST"]

    }

});

// socket connection
// export io globally

app.set("io", io);

io.on("connection", (socket) => {

    console.log("User Connected");
    // when disconnected
    socket.on("disconnect", () => {

        console.log("User Disconnected"); });

});
// use server.listen instead of app.listen

server.listen(5000, () => {
 console.log("Server running on port 5000");

});