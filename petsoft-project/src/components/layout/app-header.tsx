"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../logo";

const routes = [
	{ name: "Dashboard", path: "/app/dashboard" },
	{ name: "Account", path: "/app/account" },
];

function AppHeader() {
	const currentPath = usePathname();
	return (
		<header className="flex items-center justify-between border-b border-white/10 py-2">
			<Logo />
			<nav>
				<ul className="flex gap-2 text-xs">
					{routes.map((route) => (
						<li key={route.name}>
							<Link
								href={route.path}
								className={`text-white/70 ${
									currentPath === route.path ? "bg-black/10" : ""
								} rounded-sm px-2 py-1 hover:text-white focus:text-white transition`}
							>
								{route.name}
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}

export default AppHeader;
