import { useState } from "react";
import { useContentStore } from "../store/content";
import Navbar from "../components/Navbar";
import { Search } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { Link } from "react-router-dom";
import { getOriginalImage } from "../utils/media";

const SearchPage = () => {
	const [activeTab, setActiveTab] = useState("movie");
	const [searchTerm, setSearchTerm] = useState("");

	const [results, setResults] = useState([]);
	const { setContentType } = useContentStore();
	const fallbackResultImage = activeTab === "person" ? "/avatar1.png" : "/netflix-logo.png";

	const handleTabClick = (tab) => {
		setActiveTab(tab);
		if (tab === "movie" || tab === "tv") setContentType(tab);
		setResults([]);
	};

	const handleSearch = async (e) => {
		e.preventDefault();
		const query = searchTerm.trim();
		if (!query) {
			toast.error("Please enter a search term");
			return;
		}

		try {
			const res = await axios.get(`/api/v1/search/${activeTab}/${encodeURIComponent(query)}`);
			setResults(res.data.content);
		} catch (error) {
			if (error.response?.status === 404) {
				toast.error("Nothing found, make sure you are searching under the right category");
			} else {
				toast.error("An error occurred, please try again later");
			}
		}
	};

	return (
		<div className='bg-black min-h-screen text-white'>
			<Navbar />
			<div className='container mx-auto px-4 py-8'>
				<div className='flex justify-center gap-3 mb-4'>
					<button
						className={`py-2 px-4 rounded ${
							activeTab === "movie" ? "bg-red-600" : "bg-gray-800"
						} hover:bg-red-700`}
						onClick={() => handleTabClick("movie")}
					>
						Movies
					</button>
					<button
						className={`py-2 px-4 rounded ${
							activeTab === "tv" ? "bg-red-600" : "bg-gray-800"
						} hover:bg-red-700`}
						onClick={() => handleTabClick("tv")}
					>
						TV Shows
					</button>
					<button
						className={`py-2 px-4 rounded ${
							activeTab === "person" ? "bg-red-600" : "bg-gray-800"
						} hover:bg-red-700`}
						onClick={() => handleTabClick("person")}
					>
						Person
					</button>
				</div>

				<form className='flex gap-2 items-stretch mb-8 max-w-2xl mx-auto' onSubmit={handleSearch}>
					<input
						type='text'
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						placeholder={"Search for a " + activeTab}
						className='w-full p-2 rounded bg-gray-800 text-white'
					/>
					<button className='bg-red-600 hover:bg-red-700 text-white p-2 rounded'>
						<Search className='size-6' />
					</button>
				</form>

				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
					{results.map((result) => {
						const imagePath = activeTab === "person" ? result.profile_path : result.poster_path;
						if (!imagePath) return null;

						return (
							<div key={result.id} className='bg-gray-800 p-4 rounded'>
								{activeTab === "person" ? (
									<div className='flex flex-col items-center'>
										<img
											src={getOriginalImage(imagePath, fallbackResultImage)}
											alt={result.name}
											className='h-96 w-full rounded mx-auto object-cover bg-zinc-900'
											loading='lazy'
											onError={(e) => {
												e.currentTarget.src = fallbackResultImage;
												e.currentTarget.className = "h-96 w-full rounded mx-auto object-contain bg-zinc-900 p-8";
											}}
										/>
										<h2 className='mt-2 text-xl font-bold'>{result.name}</h2>
									</div>
								) : (
									<Link
										to={`/watch/${activeTab}/${result.id}`}
										state={{ contentType: activeTab }}
										onClick={() => {
											setContentType(activeTab);
										}}
									>
										<img
											src={getOriginalImage(imagePath, fallbackResultImage)}
											alt={result.title || result.name}
											className='h-96 w-full rounded object-cover bg-zinc-900'
											loading='lazy'
											onError={(e) => {
												e.currentTarget.src = fallbackResultImage;
												e.currentTarget.className = "h-96 w-full rounded object-contain bg-zinc-900 p-8";
											}}
										/>
										<h2 className='mt-2 text-xl font-bold'>{result.title || result.name}</h2>
									</Link>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};
export default SearchPage;
