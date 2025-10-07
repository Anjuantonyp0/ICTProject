import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

import express from "express";
import cors from "cors";
import connection from "./db.js";        // note the .js extension
import userRoutes from "./routes/user.js";
import authRoutes from "./routes/auth.js";

const app = express();

// database connection
connection();

// middlewares
app.use(express.json());
app.use(cors());

// routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}...`));
