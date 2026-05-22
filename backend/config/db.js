import mongoose from "mongoose";
import dns from "dns";
import { ENV_VARS } from "./envVars.js";

mongoose.set("bufferCommands", false);

export const connectDB = async () => {
	try {
		if (ENV_VARS.MONGO_URI?.startsWith("mongodb+srv://") && ENV_VARS.DNS_SERVERS) {
			dns.setServers(
				ENV_VARS.DNS_SERVERS.split(",")
					.map((server) => server.trim())
					.filter(Boolean)
			);
		}

		const conn = await mongoose.connect(ENV_VARS.MONGO_URI, {
			serverSelectionTimeoutMS: 15000,
		});
		console.log("MongoDB connected: " + conn.connection.host);
		return conn;
	} catch (error) {
		console.error("Error connecting to MONGODB: " + error.message);
		return null;
	}
};
