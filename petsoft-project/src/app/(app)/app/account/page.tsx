import ContentBlock from "@/components/content-block";
import H1 from "@/components/h1";
import SignOutButton from "@/components/sign-out-button";
import { checkAuth } from "@/lib/server-utils";

async function Page() {
	const session = await checkAuth();
	return (
		<main>
			<H1 className="my-8 text-white">Your account</H1>

			<ContentBlock className="h-[600px] flex flex-col items-center justify-center">
				<p> Logged in as: {session!.user!.email}</p>
				<SignOutButton />
			</ContentBlock>
		</main>
	);
}

export default Page;
