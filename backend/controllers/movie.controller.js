import { fetchFromTMDB } from "../services/tmdb.service.js";

const getPlayableTrailers = (videos = []) =>
	videos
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

export async function getTrendingMovie(req, res) {
	try {
		const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/movie/day?language=en-US");
		const randomMovie = data.results[Math.floor(Math.random() * data.results?.length)];

		res.json({ success: true, content: randomMovie });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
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
		res.status(200).json({ success: true, trailers: [] });
	}
}

export async function getMovieDetails(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}?language=en-US`);
		res.status(200).json({ success: true, content: data });
	} catch (error) {
		if (error.message.includes("404")) {
			return res.status(404).send(null);
		}

		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getSimilarMovies(req, res) {
	const { id } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`);
		res.status(200).json({ success: true, similar: data.results });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}

export async function getMoviesByCategory(req, res) {
	const { category } = req.params;
	try {
		const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`);
		res.status(200).json({ success: true, content: data.results });
	} catch (error) {
		res.status(500).json({ success: false, message: "Internal Server Error" });
	}
}
