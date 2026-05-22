import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { Info, Play } from "lucide-react";
import useGetTrendingContent from "../../hooks/useGetTrendingContent";
import { MOVIE_CATEGORIES, TV_CATEGORIES } from "../../utils/constants";
import { useContentStore } from "../../store/content";
import MovieSlider from "../../components/MovieSlider";
import { useState } from "react";
import { getOriginalImage } from "../../utils/media";

const HomeScreen = () => {
	const { trendingContent, isLoading } = useGetTrendingContent();
	const { contentType } = useContentStore();
	const [imgLoading, setImgLoading] = useState(true);

	if (isLoading && !trendingContent)
		return (
			<div className='min-h-screen bg-black text-white relative'>
				<Navbar />
				<div className='absolute inset-0 bg-zinc-900 shimmer' />
			</div>
		);

	if (!trendingContent)
		return (
			<div className='min-h-screen bg-black text-white'>
				<Navbar />
				<div className='flex min-h-[70vh] items-center justify-center px-4 text-center text-xl'>
					Unable to load featured content right now.
				</div>
			</div>
		);

	return (
		<>
			<div className='relative h-screen overflow-hidden text-white'>
				<div className='relative z-20'>
					<Navbar />
				</div>

				{imgLoading && (
					<div className='absolute inset-0 z-0 bg-zinc-900 shimmer' />
				)}

				<img
					src={getOriginalImage(trendingContent?.backdrop_path || trendingContent?.poster_path, "/hero.png")}
					alt='Hero img'
					className='absolute inset-0 z-0 h-full w-full object-cover'
					onLoad={() => {
						setImgLoading(false);
					}}
					onError={(e) => {
						setImgLoading(false);
						e.currentTarget.src = "/hero.png";
					}}
				/>

				<div className='absolute inset-0 z-0 bg-black/50' aria-hidden='true' />

				<div className='absolute inset-0 z-10 flex flex-col justify-center px-8 md:px-16 lg:px-32'>
					<div
						className='bg-gradient-to-b from-black via-transparent to-transparent 
					absolute inset-0 -z-10'
					/>

					<div className='max-w-2xl'>
						<h1 className='mt-4 text-6xl font-extrabold text-balance'>
							{trendingContent?.title || trendingContent?.name}
						</h1>
						<p className='mt-2 text-lg'>
							{trendingContent?.release_date?.split("-")[0] ||
								trendingContent?.first_air_date?.split("-")[0]}{" "}
							| {trendingContent?.adult ? "18+" : "PG-13"}
						</p>

						<p className='mt-4 text-lg'>
							{trendingContent?.overview?.length > 200
								? trendingContent?.overview.slice(0, 200) + "..."
								: trendingContent?.overview}
						</p>
					</div>

					<div className='flex mt-8'>
						<Link
							to={`/watch/${contentType}/${trendingContent?.id}`}
							state={{ contentType }}
							className='bg-white hover:bg-white/80 text-black font-bold py-2 px-4 rounded mr-4 flex
							 items-center'
						>
							<Play className='size-6 mr-2 fill-black' />
							Play
						</Link>

						<Link
							to={`/watch/${contentType}/${trendingContent?.id}`}
							state={{ contentType }}
							className='bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded flex items-center'
						>
							<Info className='size-6 mr-2' />
							More Info
						</Link>
					</div>
				</div>
			</div>

			<div className='flex flex-col gap-10 bg-black py-10'>
				{contentType === "movie"
					? MOVIE_CATEGORIES.map((category) => <MovieSlider key={category} category={category} />)
					: TV_CATEGORIES.map((category) => <MovieSlider key={category} category={category} />)}
			</div>
		</>
	);
};
export default HomeScreen;

