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
	console.error(`[MovieController] ${context} failed`);
	console.error("[MovieController] error.message:", error?.message);
	console.error("[MovieController] error.response?.data:", error?.response?.data ?? error?.data ?? null);
	console.error("[MovieController] stack:", error?.stack);
};

const sendTMDBError = (res, error) => {
	const statusCode = error?.statusCode || 500;
	const message = error?.message || "Unable to load movie content";

	return res.status(statusCode).json({
		success: false,
		message,
		tmdbStatus: error?.tmdbStatus,
	});
};

export async function getTrendingMovie(req, res) {
	console.info("[MovieController] Incoming request:", req.method, req.originalUrl);
	try {
		const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/movie/day?language=en-US");
		const results = Array.isArray(data?.results) ? data.results : [];

		if (results.length === 0) {
			const error = new Error("TMDB trending movie response did not include results");
			logControllerError("getTrendingMovie", error);
			return res.status(502).json({ success: false, message: "TMDB returned no trending movies" });
		}

		const randomMovie = results[Math.floor(Math.random() * results.length)];

		res.json({ success: true, content: randomMovie });
	} catch (error) {
		logControllerError("getTrendingMovie", error);
		return sendTMDBError(res, error);
	}
}

export async function getMovieTrailers(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`);
		let trailers = getPlayableTrailers(data.results);

		if (trailers.length === 0) {
			const fallbackData = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/videos`);
			trailers = getPlayableTrailers(fallbackData.results);
		}

		res.json({ success: true, trailers });
	} catch (error) {
		logTMDBError("getMovieTrailers", error);
		res.status(200).json({ success: true, trailers: [] });
	}
}

export async function getMovieDetails(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}?language=en-US`);
		res.status(200).json({ success: true, content: data });
	} catch (error) {
		logControllerError("getMovieDetails", error);

		if (error?.tmdbStatus === 404 || error?.message?.includes("404")) {
			return res.status(404).send(null);
		}

		return sendTMDBError(res, error);
	}
}

export async function getSimilarMovies(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`);
		const similar = Array.isArray(data?.results) ? data.results : [];
		res.status(200).json({ success: true, similar });
	} catch (error) {
		logControllerError("getSimilarMovies", error);
		return sendTMDBError(res, error);
	}
}

export async function getMoviesByCategory(req, res) {
	const { category } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`);
		const content = Array.isArray(data?.results) ? data.results : [];
		res.status(200).json({ success: true, content });
	} catch (error) {
		logControllerError("getMoviesByCategory", error);
		return sendTMDBError(res, error);
	}
}
