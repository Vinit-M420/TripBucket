import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./routes/user.js";
import tripRoutes from "./routes/trip.js";
import contentRoutes from "./routes/content.js"
import connectToDatabase from "./db/db.js";
import { errorHandler } from "./middleware/error_handler.js";

const app = express();
dotenv.config();
    
if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set");

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/trip", tripRoutes);
app.use("/api/v1/content", contentRoutes);
app.use(errorHandler);

// DB connection
connectToDatabase().then(() => {
    const PORT = process.env.PORT;
    app.listen(PORT, () => console.log("Server running on localhost:" + PORT));
});