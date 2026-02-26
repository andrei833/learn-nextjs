import logo from "@/../public/logo.svg";
import Image from "next/image";
import Link from "next/link";
function Logo({
	className,
	width,
	height,
}: {
	className?: string;
	width?: number;
	height?: number;
}) {
	return (
		<Link href="/">
			<Image
				priority
				src={logo}
				alt="Logo"
				width={width || 50}
				height={height || 50}
				className={className}
			/>
		</Link>
	);
}

export default Logo;
