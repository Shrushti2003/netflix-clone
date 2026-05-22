import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateTokenAndSetCookie } from "../utils/generateToken.js";
import { ENV_VARS } from "../config/envVars.js";

const clearAuthCookie = (res) => {
	res.clearCookie("jwt-netflix", {
		httpOnly: true,
		sameSite: "strict",
		secure: ENV_VARS.NODE_ENV !== "development",
	});
};

const requireDatabase = (req, res) => {
	if (req.dbReady) return true;

	res.status(503).json({
		success: false,
		message: "Database connection is unavailable. Make sure MongoDB is running and restart the backend.",
	});
	return false;
};

export async function signup(req, res) {
	try {
		if (!requireDatabase(req, res)) return;

		const { email, password, username } = req.body;

		if (!email || !password || !username) {
			return res.status(400).json({ success: false, message: "All fields are required" });
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(email)) {
			return res.status(400).json({ success: false, message: "Invalid email" });
		}

		if (password.length < 6) {
			return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
		}

		const existingUserByEmail = await User.findOne({ email: email });

		if (existingUserByEmail) {
			return res.status(400).json({ success: false, message: "Email already exists" });
		}

		const existingUserByUsername = await User.findOne({ username: username });

		if (existingUserByUsername) {
			return res.status(400).json({ success: false, message: "Username already exists" });
		}

		const salt = await bcryptjs.genSalt(10);
		const hashedPassword = await bcryptjs.hash(password, salt);

		const PROFILE_PICS = ["/avatar1.png", "/avatar2.jpg", "/avatar3.png"];

		const image = PROFILE_PICS[Math.floor(Math.random() * PROFILE_PICS.length)];

		const newUser = new User({
			email,
			password: hashedPassword,
			username,
			image,
		});

		generateTokenAndSetCookie(newUser._id, res);
		await newUser.save();

		res.status(201).json({
			success: true,
			user: {
				...newUser._doc,
				password: "",
			},
		});
	} catch (error) {
		console.log("Error in signup controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function login(req, res) {
	try {
		if (!requireDatabase(req, res)) return;

		const { username, password } = req.body;
		const cleanUsername = username?.trim();

		if (!cleanUsername || !password) {
			return res.status(400).json({ success: false, message: "All fields are required" });
		}

		const user = await User.findOne({ username: cleanUsername });
		if (!user) {
			return res.status(404).json({ success: false, message: "Invalid credentials" });
		}

		const isPasswordCorrect = await bcryptjs.compare(password, user.password);

		if (!isPasswordCorrect) {
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}

		generateTokenAndSetCookie(user._id, res);

		res.status(200).json({
			success: true,
			user: {
				...user._doc,
				password: "",
			},
		});
	} catch (error) {
		console.log("Error in login controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function logout(req, res) {
	try {
		clearAuthCookie(res);
		res.status(200).json({ success: true, message: "Logged out successfully" });
	} catch (error) {
		console.log("Error in logout controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function authCheck(req, res) {
	try {
		const token = req.cookies["jwt-netflix"];

		if (!token) {
			return res.status(200).json({ success: true, user: null });
		}

		if (!req.dbReady) {
			clearAuthCookie(res);
			return res.status(200).json({ success: true, user: null });
		}

		const decoded = jwt.verify(token, ENV_VARS.JWT_SECRET);
		const user = await User.findById(decoded.userId).select("-password");

		if (!user) {
			clearAuthCookie(res);
			return res.status(200).json({ success: true, user: null });
		}

		res.status(200).json({ success: true, user });
	} catch (error) {
		console.log("Error in authCheck controller", error.message);
		clearAuthCookie(res);
		res.status(200).json({ success: true, user: null });
	}
}
