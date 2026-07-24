import dns from "node:dns";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { ENV_VARS } from "../config/envVars.js";

dns.setDefaultResultOrder("ipv4first");

const execFileAsync = promisify(execFile);

export class TMDBServiceError extends Error {
	constructor(message, { statusCode = 500, tmdbStatus, data, cause } = {}) {
		super(message);
		this.name = "TMDBServiceError";
		this.statusCode = statusCode;
		this.tmdbStatus = tmdbStatus;
		this.data = data;
		this.cause = cause;
	}
}

const redactUrl = (url) => url.replace(/api_key=[^&]+/i, "api_key=[REDACTED]");
const redactSecrets = (value) => {
	if (typeof value !== "string") return value;
	return ENV_VARS.TMDB_API_KEY ? value.replaceAll(ENV_VARS.TMDB_API_KEY, "[REDACTED]") : value;
};

export const logTMDBError = (context, error) => {
	console.error(`[TMDB] ${context} failed`);
	console.error("[TMDB] error.message:", redactSecrets(error?.message));
	console.error("[TMDB] error.response?.data:", error?.response?.data ?? error?.data ?? null);
	console.error("[TMDB] stack:", redactSecrets(error?.stack));
};

const fetchWithCurl = async (url) => {
	const curlCommand = process.platform === "win32" ? "curl.exe" : "curl";
	const { stdout } = await execFileAsync(
		curlCommand,
		[
			"-sS",
			"--retry",
			"2",
			"--retry-all-errors",
			"--retry-delay",
			"1",
			"--http1.1",
			"--max-time",
			"10",
			"-w",
			"\nHTTP_STATUS:%{http_code}",
			"-H",
			"Accept: application/json",
			"-H",
			`Authorization: Bearer ${ENV_VARS.TMDB_API_KEY}`,
			url,
		],
		{ maxBuffer: 1024 * 1024 * 5 }
	);
	const [body, statusText] = stdout.split(/\nHTTP_STATUS:/);
	const status = Number(statusText);

	return {
		status,
		ok: status >= 200 && status < 300,
		json: async () => JSON.parse(body),
	};
};

export const fetchFromTMDB = async (url) => {
	if (!ENV_VARS.TMDB_API_KEY) {
		console.error("[TMDB] TMDB_API_KEY exists: false");
		throw new TMDBServiceError("TMDB_API_KEY is not configured", {
			statusCode: 500,
		});
	}

	console.info("[TMDB] TMDB_API_KEY exists: true");
	console.info("[TMDB] Request URL:", redactUrl(url));

	let response;
	const maxAttempts = 2;
	for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
		try {
			response = await fetch(url, {
				headers: {
					accept: "application/json",
					Authorization: "Bearer " + ENV_VARS.TMDB_API_KEY,
				},
				signal: AbortSignal.timeout(10000),
			});
			break;
		} catch (error) {
			logTMDBError(`Network request attempt ${attempt}`, error);

			if (attempt === maxAttempts) {
				try {
					console.info("[TMDB] Retrying request with curl transport");
					response = await fetchWithCurl(url);
					break;
				} catch (curlError) {
					logTMDBError("curl fallback", curlError);
					throw new TMDBServiceError("Unable to reach TMDB", {
						statusCode: 503,
						cause: curlError,
					});
				}
			}
		}
	}

	console.info("[TMDB] Response status:", response.status);

	let data;
	try {
		data = await response.json();
	} catch (error) {
		logTMDBError("Response parsing", error);
		throw new TMDBServiceError("TMDB returned malformed JSON", {
			statusCode: 502,
			tmdbStatus: response.status,
			cause: error,
		});
	}

	if (!response.ok) {
		const error = new TMDBServiceError(data?.status_message || "TMDB returned an error", {
			statusCode: 502,
			tmdbStatus: response.status,
			data,
		});
		logTMDBError("TMDB response", error);
		throw error;
	}

	return data;
};

