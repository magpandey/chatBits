
import express from "express";
import { connectDb } from "./db/index.js";
import cookieParser from "cookie-parser";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors({
    origin: "*",
    credentials: true
}));

app.use(express.json({
    limit: "15kb"
}));

app.use(cookieParser());


import authRoutes from "./routes/auth.route.js";

app.use("/api/v1/auth", authRoutes);

// Start server only after MongoDB connects
const startServer = async () => {
    try {
        await connectDb();

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
