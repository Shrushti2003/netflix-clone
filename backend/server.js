import express from "express";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import path from "path";

import authRoutes from "./routes/auth.route.js";
import movieRoutes from "./routes/movie.route.js";
import tvRoutes from "./routes/tv.route.js";
import searchRoutes from "./routes/search.route.js";

import { ENV_VARS } from "./config/envVars.js";
import { connectDB } from "./config/db.js";
import { protectRoute } from "./middleware/protectRoute.js";

const app = express();

const PORT = ENV_VARS.PORT;
const __dirname = path.resolve();

app.use(express.json()); // will allow us to parse req.body
app.use(cookieParser());

app.use((req, res, next) => {
	req.dbReady = mongoose.connection.readyState === 1;
	next();
});

if (!ENV_VARS.MONGO_URI || !ENV_VARS.JWT_SECRET || !ENV_VARS.TMDB_API_KEY) {
	console.warn("Missing one or more required environment variables: MONGO_URI, JWT_SECRET, TMDB_API_KEY");
}

app.get("/api/health", (_req, res) => {
	res.status(200).json({
		success: true,
		mongo: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
	});
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/movie", protectRoute, movieRoutes);
app.use("/api/v1/tv", protectRoute, tvRoutes);
app.use("/api/v1/search", protectRoute, searchRoutes);

if (ENV_VARS.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));

	app.get(/.*/, (_req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

app.listen(PORT, () => {
	console.log("Server started at http://localhost:" + PORT);
});

connectDB();

