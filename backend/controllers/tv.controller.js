import { fetchFromTMDB, logTMDBError } from "../services/tmdb.service.js";

const getPlayableTrailers = (videos = []) =>
	(Array.isArray(videos) ? videos : [])
		.filter((video) => video?.site === "YouTube" && video?.key)
		.sort((a, b) => {
			const score = (video) => {
				if (video.type === "Trailer" && video.official) return 0;
				if (video.type === "Trailer") return 1;
				if (video.type === "Teaser") return 2;
				return 3;
			};

			return score(a) - score(b);
		});

const logControllerError = (context, error) => {
	console.error(`[TvController] ${context} failed`);
	console.error("[TvController] error.message:", error?.message);
	console.error("[TvController] error.response?.data:", error?.response?.data ?? error?.data ?? null);
	console.error("[TvController] stack:", error?.stack);
};

const sendTMDBError = (res, error) => {
	const statusCode = error?.statusCode || 500;
	const message = error?.message || "Unable to load TV content";

	return res.status(statusCode).json({
		success: false,
		message,
		tmdbStatus: error?.tmdbStatus,
	});
};

export async function getTrendingTv(req, res) {
	console.info("[TvController] Incoming request:", req.method, req.originalUrl);
	try {
		const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/tv/day?language=en-US");
		const results = Array.isArray(data?.results) ? data.results : [];

		if (results.length === 0) {
			const error = new Error("TMDB trending TV response did not include results");
			logControllerError("getTrendingTv", error);
			return res.status(502).json({ success: false, message: "TMDB returned no trending TV shows" });
		}

		const randomMovie = results[Math.floor(Math.random() * results.length)];

		res.json({ success: true, content: randomMovie });
	} catch (error) {
		logControllerError("getTrendingTv", error);
		return sendTMDBError(res, error);
	}
}

export async function getTvTrailers(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}/videos?language=en-US`);
		let trailers = getPlayableTrailers(data.results);

		if (trailers.length === 0) {
			const fallbackData = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}/videos`);
			trailers = getPlayableTrailers(fallbackData.results);
		}

		res.json({ success: true, trailers });
	} catch (error) {
		logTMDBError("getTvTrailers", error);
		res.status(200).json({ success: true, trailers: [] });
	}
}

export async function getTvDetails(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}?language=en-US`);
		res.status(200).json({ success: true, content: data });
	} catch (error) {
		logControllerError("getTvDetails", error);

		if (error?.tmdbStatus === 404 || error?.message?.includes("404")) {
			return res.status(404).send(null);
		}

		return sendTMDBError(res, error);
	}
}

export async function getSimilarTvs(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}/similar?language=en-US&page=1`);
		const similar = Array.isArray(data?.results) ? data.results : [];
		res.status(200).json({ success: true, similar });
	} catch (error) {
		logControllerError("getSimilarTvs", error);
		return sendTMDBError(res, error);
	}
}

export async function getTvsByCategory(req, res) {
	const { category } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${category}?language=en-US&page=1`);
		const content = Array.isArray(data?.results) ? data.results : [];
		res.status(200).json({ success: true, content });
	} catch (error) {
		logControllerError("getTvsByCategory", error);
		return sendTMDBError(res, error);
	}
}
