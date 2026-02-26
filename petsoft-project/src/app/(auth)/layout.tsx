import Logo from "@/components/logo";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
	title: "PetSoft - Login",
	description: "Authenticate to access PetSoft features",
};

export default async function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className="flex flex-col gap-y-5 items-center justify-center min-h-screen bg-gray-100">
			<Logo />
			{children}
			<Toaster position="top-right" />
		</div>
	);
}
