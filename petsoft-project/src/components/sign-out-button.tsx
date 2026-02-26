"use client";
import { logOut } from "@/actions/actions";
import { useTransition } from "react";
import { Button } from "./ui/button";

export default function SignOutButton() {
	const [isPending, startTransition] = useTransition();
	return (
		<Button
			variant="destructive"
			className="mt-8"
			onClick={() => {
				startTransition(async () => {
					await logOut();
				});
			}}
			disabled={isPending}
		>
			{isPending ? "Signing out..." : "Sign out"}
		</Button>
	);
}
