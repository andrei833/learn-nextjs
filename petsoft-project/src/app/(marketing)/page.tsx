import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
	return (
		<main className="bg-[#5dc9a8] min-h-screen flex flex-col xl:flex-row items-center justify-center gap-10">
			<Image
				src="https://bytegrad.com/course-assets/react-nextjs/petsoft-preview.png"
				alt="Preview of PetSoft application"
				width={519}
				height={472}
			/>
			<div>
				<Logo width={100} height={100} />
				<h1 className="text-5xl font-semibold my-6 max-w-[500px]">
					Manage your <span className="font-extrabold">pet daycare</span> with
					ease
				</h1>
				<p className="text-2xl font-medium max-w-[600px]">
					With our intuitive interface, you can easily manage your pet&apos;s
					appointments.
				</p>
				<div className="mt-10 space-x-3">
					<Button asChild>
						<Link href="/signup">Get Started</Link>
					</Button>
					<Button asChild variant="secondary">
						<Link href="/login">Log In</Link>
					</Button>
				</div>
			</div>
		</main>
	);
}
