import dotenv from "dotenv";

dotenv.config();

export const ENV_VARS = {
	MONGO_URI: process.env.MONGO_URI,
	PORT: process.env.PORT || process.env.PORt || 5000,
	JWT_SECRET: process.env.JWT_SECRET,
	NODE_ENV: process.env.NODE_ENV || "development",
	TMDB_API_KEY: process.env.TMDB_API_KEY,
	DNS_SERVERS: process.env.DNS_SERVERS || "8.8.8.8,1.1.1.1",
};
