import { useState } from "react";
import { Link } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";
import { useAuthStore } from "../store/authUser";

const REMEMBERED_USERNAME_KEY = "netflix-remembered-username";

const LoginPage = () => {
	const savedUsername = localStorage.getItem(REMEMBERED_USERNAME_KEY) || "";
	const [username, setUsername] = useState(savedUsername);
	const [password, setPassword] = useState("");
	const [rememberMe, setRememberMe] = useState(Boolean(savedUsername));

	const { login, isLoggingIn } = useAuthStore();

	const handleLogin = async (e) => {
		e.preventDefault();
		const cleanUsername = username.trim();
		const user = await login({ username: cleanUsername, password });

		if (!user) return;

		if (rememberMe) {
			localStorage.setItem(REMEMBERED_USERNAME_KEY, user.username || cleanUsername);
		} else {
			localStorage.removeItem(REMEMBERED_USERNAME_KEY);
		}
	};

	return (
		<div className='h-screen w-full hero-bg'>
			<header className='max-w-6xl mx-auto flex items-center justify-between p-4'>
				<Link to={"/"}>
					<img src='/netflix-logo.png' alt='logo' className='w-52' />
				</Link>
			</header>

			<div className='flex justify-center items-center mt-20 mx-3'>
				<div className='w-full max-w-md p-8 space-y-6 bg-black/60 rounded-lg shadow-md'>
					<h1 className='text-center text-white text-2xl font-bold mb-4'>Login</h1>

					<form className='space-y-4' onSubmit={handleLogin}>
						<div>
							<label htmlFor='username' className='text-sm font-medium text-gray-300 block'>
								Username
							</label>
							<input
								type='text'
								className='w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring'
								placeholder='your username'
								id='username'
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								autoComplete='username'
							/>
						</div>

						<div>
							<label htmlFor='password' className='text-sm font-medium text-gray-300 block'>
								Password
							</label>
							<PasswordInput
								id='password'
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								autoComplete='current-password'
							/>
						</div>

						<label className='flex items-center gap-2 text-sm text-gray-300'>
							<input
								type='checkbox'
								className='size-4 accent-red-600'
								checked={rememberMe}
								onChange={(e) => setRememberMe(e.target.checked)}
							/>
							Remember me
						</label>

						<button
							className='w-full py-2 bg-red-600 text-white font-semibold rounded-md
							hover:bg-red-700
						'
							disabled={isLoggingIn}
						>
							{isLoggingIn ? "Loading..." : "Login"}
						</button>
					</form>
					<div className='text-center text-gray-400'>
						Don't have an account?{" "}
						<Link to={"/signup"} className='text-red-500 hover:underline'>
							Sign Up
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};
export default LoginPage;
