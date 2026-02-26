import AppFooter from "@/components/layout/app-footer";
import AppHeader from "@/components/layout/app-header";
import BackgroundPattern from "@/components/layout/background-pattern";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
	title: "PetSoft - App",
	description: "Take care of your pets with reliably with PetSoft",
};

export default async function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<BackgroundPattern />

			<div className="max-w-[1050px] mx-auto px-4 flex flex-col min-h-screen">
				<AppHeader />
				{children}
				<AppFooter />
				<Toaster position="top-right" />
			</div>
		</>
	);
}
