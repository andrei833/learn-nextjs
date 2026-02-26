import BackgroundPattern from "@/components/layout/background-pattern";
import PetContextProvider from "@/contexts/pet-context-provider";
import SearchContextProvider from "@/contexts/search-context-provider";
import { checkAuth, getPetsByUserId } from "@/lib/server-utils";
import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "PetSoft - Dashboard",
	description: "Manage your pets reliably with PetSoft",
};

export default async function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await checkAuth();
	const pets = await getPetsByUserId(session.user.id);

	return (
		<>
			<BackgroundPattern />
			<SearchContextProvider>
				<PetContextProvider data={pets}>{children}</PetContextProvider>
			</SearchContextProvider>
		</>
	);
}
