import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const PasswordInput = ({ id, value, onChange, placeholder = "********", autoComplete = "current-password" }) => {
	const [isVisible, setIsVisible] = useState(false);
	const Icon = isVisible ? Eye : EyeOff;

	return (
		<div className='relative mt-1'>
			<input
				type={isVisible ? "text" : "password"}
				className='w-full px-3 py-2 pr-11 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring'
				placeholder={placeholder}
				id={id}
				value={value}
				onChange={onChange}
				autoComplete={autoComplete}
			/>
			<button
				type='button'
				className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white focus:outline-none'
				onClick={() => setIsVisible((current) => !current)}
				aria-label={isVisible ? "Hide password" : "Show password"}
				aria-pressed={isVisible}
			>
				<Icon className='size-5' />
			</button>
		</div>
	);
};

export default PasswordInput;
