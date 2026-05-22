import { ORIGINAL_IMG_BASE_URL, SMALL_IMG_BASE_URL } from "./constants";

export const getOriginalImage = (path, fallback = "/netflix-logo.png") =>
	path ? `${ORIGINAL_IMG_BASE_URL}${path}` : fallback;

export const getSmallImage = (path, fallback = "/netflix-logo.png") => (path ? `${SMALL_IMG_BASE_URL}${path}` : fallback);

export const getYoutubeThumb = (key, quality = "maxresdefault") =>
	`https://img.youtube.com/vi/${key}/${quality}.jpg`;
