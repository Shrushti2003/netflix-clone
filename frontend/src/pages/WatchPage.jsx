import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useContentStore } from "../store/content";
import axios from "axios";
import Navbar from "../components/Navbar";
import { ArrowLeft, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { formatReleaseDate } from "../utils/dateFunction";
import WatchPageSkeleton from "../components/skeletons/WatchPageSkeleton";
import { getOriginalImage, getSmallImage, getYoutubeThumb } from "../utils/media";

const watchCache = new Map();

const WatchPage = () => {
	const { id, type } = useParams();
	const location = useLocation();
	const navigate = useNavigate();
	const [trailers, setTrailers] = useState([]);
	const [currentTrailerIdx, setCurrentTrailerIdx] = useState(0);
	const [loading, setLoading] = useState(true);
	const [content, setContent] = useState(null);
	const [similarContent, setSimilarContent] = useState([]);
	const { contentType, setContentType } = useContentStore();
	const resolvedContentType = type === "movie" || type === "tv" ? type : location.state?.contentType || contentType;

	const sliderRef = useRef(null);
	const activeTrailerParam = new URLSearchParams(location.search).get("trailer");
	const activeTrailerIdx = Number(activeTrailerParam);
	const isTrailerOpen =
		activeTrailerParam !== null && Number.isInteger(activeTrailerIdx) && trailers[activeTrailerIdx]?.key;
	const activeTrailer = isTrailerOpen ? trailers[activeTrailerIdx] : null;

	const closeTrailer = useCallback(() => {
		if (location.state?.trailerOverlay) {
			navigate(-1);
			return;
		}

		navigate({ pathname: location.pathname, search: "" }, { replace: true });
	}, [location.pathname, location.state, navigate]);

	useEffect(() => {
		const controller = new AbortController();
		const fallbackContentType = resolvedContentType === "movie" ? "tv" : "movie";
		const contentTypesToTry = type === "movie" || type === "tv" ? [resolvedContentType] : [resolvedContentType, fallbackContentType];
		const cachedPages = contentTypesToTry.map((mediaType) => watchCache.get(`${mediaType}:${id}`)).filter(Boolean);
		const cachedPage = cachedPages.find((page) => page.trailers?.length > 0) || cachedPages[0];

		Promise.resolve().then(() => {
			if (controller.signal.aborted) return;

			if (cachedPage) {
				setContent(cachedPage.content);
				setSimilarContent(cachedPage.similarContent);
				setTrailers(cachedPage.trailers);
				setCurrentTrailerIdx(0);
				if (cachedPage.mediaType && cachedPage.mediaType !== contentType) setContentType(cachedPage.mediaType);
				setLoading(false);
				return;
			}

			setLoading(true);
		});

		const loadWatchData = async (mediaType) => {
			const [detailsRes, similarRes, trailersRes] = await Promise.allSettled([
				axios.get(`/api/v1/${mediaType}/${id}/details`, { signal: controller.signal }),
				axios.get(`/api/v1/${mediaType}/${id}/similar`, { signal: controller.signal }),
				axios.get(`/api/v1/${mediaType}/${id}/trailers`, { signal: controller.signal }),
			]);

			if (detailsRes.status !== "fulfilled") {
				throw detailsRes.reason;
			}

			return {
				mediaType,
				content: detailsRes.value.data.content,
				similarContent: similarRes.status === "fulfilled" ? similarRes.value.data.similar || [] : [],
				trailers:
					trailersRes.status === "fulfilled" && Array.isArray(trailersRes.value.data.trailers)
						? trailersRes.value.data.trailers
						: [],
			};
		};

		const getWatchPageData = async () => {
			try {
				let nextPage = null;

				for (const mediaType of contentTypesToTry) {
					try {
						const candidate = await loadWatchData(mediaType);
						nextPage = nextPage || candidate;
						if (candidate.trailers.length > 0 || type === "movie" || type === "tv") {
							nextPage = candidate;
							break;
						}
					} catch {
						// Try the alternate media type for legacy /watch/:id links.
					}
				}

				if (!nextPage) {
					throw new Error("Content not found");
				}

				watchCache.set(`${nextPage.mediaType}:${id}`, nextPage);
				setContent(nextPage.content);
				setSimilarContent(nextPage.similarContent);
				setTrailers(nextPage.trailers);
				setCurrentTrailerIdx(0);
				if (nextPage.mediaType !== contentType) setContentType(nextPage.mediaType);
			} catch (error) {
				if (!controller.signal.aborted) {
					if (error.response?.status === 404) setContent(null);
					else if (!cachedPage) setContent(null);
					if (!cachedPage) {
						setSimilarContent([]);
						setTrailers([]);
					}
				}
			} finally {
				if (!controller.signal.aborted) setLoading(false);
			}
		};

		getWatchPageData();
		return () => {
			controller.abort();
		};
	}, [contentType, id, resolvedContentType, setContentType, type]);

	useEffect(() => {
		if (!isTrailerOpen) return;

		const handleKeyDown = (event) => {
			if (event.key === "Escape") closeTrailer();
		};

		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [closeTrailer, isTrailerOpen]);

	const handleNext = () => {
		if (currentTrailerIdx < trailers.length - 1) {
			setCurrentTrailerIdx(currentTrailerIdx + 1);
		}
	};
	const handlePrev = () => {
		if (currentTrailerIdx > 0) {
			setCurrentTrailerIdx(currentTrailerIdx - 1);
		}
	};

	const openTrailer = () => {
		navigate(
			{ pathname: location.pathname, search: `?trailer=${currentTrailerIdx}` },
			{ state: { ...(location.state || {}), trailerOverlay: true } }
		);
	};

	const scrollLeft = () => {
		if (sliderRef.current) sliderRef.current.scrollBy({ left: -sliderRef.current.offsetWidth, behavior: "smooth" });
	};
	const scrollRight = () => {
		if (sliderRef.current) sliderRef.current.scrollBy({ left: sliderRef.current.offsetWidth, behavior: "smooth" });
	};

	if (loading)
		return (
			<div className='min-h-screen bg-black p-10'>
				<WatchPageSkeleton />
			</div>
		);

	if (!content) {
		return (
			<div className='bg-black text-white h-screen'>
				<div className='max-w-6xl mx-auto'>
					<Navbar />
					<div className='text-center mx-auto px-4 py-8 h-full mt-40'>
						<h2 className='text-2xl sm:text-5xl font-bold text-balance'>Content not found</h2>
						<p className='mt-4 text-gray-300'>Please go back and try another title.</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='bg-black min-h-screen text-white'>
			<div className='mx-auto container px-4 py-8 h-full'>
				<Navbar />

				{trailers.length > 0 && (
					<div className='flex justify-between items-center mb-4'>
						<button
							className={`
							bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded ${
								currentTrailerIdx === 0 ? "opacity-50 cursor-not-allowed " : ""
							}}
							`}
							disabled={currentTrailerIdx === 0}
							onClick={handlePrev}
						>
							<ChevronLeft size={24} />
						</button>

						<button
							className={`
							bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded ${
								currentTrailerIdx === trailers.length - 1 ? "opacity-50 cursor-not-allowed " : ""
							}}
							`}
							disabled={currentTrailerIdx === trailers.length - 1}
							onClick={handleNext}
						>
							<ChevronRight size={24} />
						</button>
					</div>
				)}

				<div className='mb-8 p-2 sm:px-10 md:px-32'>
					{trailers.length > 0 && (
						<div className='mx-auto aspect-video max-h-[720px] overflow-hidden rounded-lg bg-zinc-900 shadow-2xl'>
							<button
								type='button'
								className='relative h-full w-full group'
								onClick={openTrailer}
								aria-label={`Play ${content?.title || content?.name} trailer`}
							>
								<img
									src={getYoutubeThumb(trailers[currentTrailerIdx].key)}
									alt={trailers[currentTrailerIdx].name || `${content?.title || content?.name} trailer`}
									className='h-full w-full object-cover transition duration-300 group-hover:scale-105'
									onError={(e) => {
										e.currentTarget.src = getYoutubeThumb(trailers[currentTrailerIdx].key, "hqdefault");
									}}
								/>
								<span className='absolute inset-0 bg-black/25' />
								<span className='absolute inset-0 flex items-center justify-center'>
									<span className='flex size-20 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110'>
										<Play className='ml-1 size-10 fill-white' />
									</span>
								</span>
							</button>
						</div>
					)}

					{trailers?.length === 0 && (
						<div className='relative mx-auto flex aspect-video max-h-[720px] flex-col items-center justify-center overflow-hidden rounded-lg bg-zinc-900 px-6 text-center shadow-2xl'>
							<img
								src={getOriginalImage(content?.backdrop_path || content?.poster_path)}
								alt={content?.title || content?.name}
								className='absolute inset-0 h-full w-full object-cover opacity-20 blur-sm'
								onError={(e) => {
									e.currentTarget.style.display = "none";
								}}
							/>
							<h2 className='relative z-10 text-xl md:text-2xl'>
								No trailer available for{" "}
								<span className='font-bold text-red-600'>{content?.title || content?.name}</span>
							</h2>
						</div>
					)}
				</div>

				{/* movie details */}
				<div
					className='flex flex-col md:flex-row items-center justify-between gap-20 
				max-w-6xl mx-auto'
				>
					<div className='mb-4 md:mb-0'>
						<h2 className='text-5xl font-bold text-balance'>{content?.title || content?.name}</h2>

						<p className='mt-2 text-lg'>
							{formatReleaseDate(content?.release_date || content?.first_air_date)} |{" "}
							{content?.adult ? (
								<span className='text-red-600'>18+</span>
							) : (
								<span className='text-green-600'>PG-13</span>
							)}{" "}
						</p>
						<p className='mt-4 text-lg'>{content?.overview}</p>
					</div>
					<img
						src={getOriginalImage(content?.poster_path)}
						alt={content?.title || content?.name}
						className='max-h-[600px] rounded-md bg-zinc-900 object-cover'
						onError={(e) => {
							e.currentTarget.src = "/netflix-logo.png";
							e.currentTarget.className = "max-h-[600px] rounded-md bg-zinc-900 object-contain p-10";
						}}
					/>
				</div>

				{similarContent.length > 0 && (
					<div className='mt-12 max-w-5xl mx-auto relative'>
						<h3 className='text-3xl font-bold mb-4'>Similar Movies/Tv Show</h3>

						<div className='flex overflow-x-scroll scrollbar-hide gap-4 pb-4 group' ref={sliderRef}>
							{similarContent.map((content) => {
								if (content.poster_path === null) return null;
								return (
									<Link
										key={content.id}
										to={`/watch/${resolvedContentType}/${content.id}`}
										state={{ contentType: resolvedContentType }}
										className='w-52 flex-none'
									>
										<img
											src={getSmallImage(content.poster_path)}
											alt='Poster path'
											className='h-72 w-full rounded-md bg-zinc-900 object-cover'
											loading='lazy'
											onError={(e) => {
												e.currentTarget.src = "/netflix-logo.png";
												e.currentTarget.className = "h-72 w-full rounded-md bg-zinc-900 object-contain p-6";
											}}
										/>
										<h4 className='mt-2 text-lg font-semibold'>{content.title || content.name}</h4>
									</Link>
								);
							})}

							<ChevronRight
								className='absolute top-1/2 -translate-y-1/2 right-2 w-8 h-8
										opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer
										 bg-red-600 text-white rounded-full'
								onClick={scrollRight}
							/>
							<ChevronLeft
								className='absolute top-1/2 -translate-y-1/2 left-2 w-8 h-8 opacity-0 
								group-hover:opacity-100 transition-all duration-300 cursor-pointer bg-red-600 
								text-white rounded-full'
								onClick={scrollLeft}
							/>
						</div>
					</div>
				)}

				{isTrailerOpen && (
					<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 animate-[page-enter_160ms_ease-out]'>
						<button
							type='button'
							className='absolute left-4 top-4 flex items-center gap-2 rounded-full bg-zinc-800/90 px-4 py-3 text-white transition hover:bg-zinc-700'
							onClick={closeTrailer}
							aria-label='Back to details'
						>
							<ArrowLeft className='size-5' />
							<span className='hidden sm:inline'>Back</span>
						</button>

						<button
							type='button'
							className='absolute right-4 top-4 rounded-full bg-zinc-800/90 p-3 text-white transition hover:bg-zinc-700'
							onClick={closeTrailer}
							aria-label='Close trailer'
						>
							<X className='size-6' />
						</button>

						<div className='aspect-video w-full max-w-6xl overflow-hidden rounded-lg bg-black shadow-2xl'>
							<iframe
								title={activeTrailer.name || `${content?.title || content?.name} trailer`}
								src={`https://www.youtube.com/embed/${activeTrailer.key}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
								className='h-full w-full'
								allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
								allowFullScreen
							/>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
export default WatchPage;
