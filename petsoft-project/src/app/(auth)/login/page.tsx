import AuthForm from "@/components/auth-form";
import H1 from "@/components/h1";
import Link from "next/link";

async function Page() {
	return (
		<main className="gap-y-3 flex flex-col">
			<H1 className="text-center mb-4">Log in</H1>
			<AuthForm type="login" />
			<p>
				Don&apos;t have an account?
				<Link href="/signup" className="mt-6 text-[#2c9676] hover:underline">
					{" "}
					Sign up
				</Link>
			</p>
		</main>
	);
}

export default Page;
