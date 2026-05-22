import { useLocation } from "react-router-dom";

const PageTransition = ({ children }) => {
	const location = useLocation();

	return (
		<main key={location.pathname} className='page-transition bg-black'>
			{children}
		</main>
	);
};

export default PageTransition;
