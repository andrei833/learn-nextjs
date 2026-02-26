import AuthForm from "@/components/auth-form";
import H1 from "@/components/h1";
import Link from "next/link";

function Page() {
	return (
		<main className="gap-y-3 flex flex-col">
			<H1 className="text-center mb-4">Sign Up</H1>
			<AuthForm type="signup" />
			<p>
				Already have an account?
				<Link href="/login" className="mt-6 text-[#2c9676] hover:underline">
					{" "}
					Log in
				</Link>
			</p>
		</main>
	);
}

export default Page;
