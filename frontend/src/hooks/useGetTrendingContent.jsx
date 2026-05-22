import { useEffect, useState } from "react";
import { useContentStore } from "../store/content";
import axios from "axios";

const trendingCache = new Map();

const useGetTrendingContent = () => {
	const [trendingContent, setTrendingContent] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const { contentType } = useContentStore();

	useEffect(() => {
		const cachedContent = trendingCache.get(contentType);
		const controller = new AbortController();

		Promise.resolve().then(() => {
			if (controller.signal.aborted) return;

			if (cachedContent) {
				setTrendingContent(cachedContent);
				setIsLoading(false);
				return;
			}

			setTrendingContent(null);
			setIsLoading(true);
		});

		const getTrendingContent = async () => {
			try {
				const res = await axios.get(`/api/v1/${contentType}/trending`, { signal: controller.signal });
				trendingCache.set(contentType, res.data.content);
				setTrendingContent(res.data.content);
			} catch {
				if (!controller.signal.aborted && !cachedContent) setTrendingContent(null);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};

		getTrendingContent();
		return () => {
			controller.abort();
		};
	}, [contentType]);

	return { trendingContent, isLoading };
};
export default useGetTrendingContent;
