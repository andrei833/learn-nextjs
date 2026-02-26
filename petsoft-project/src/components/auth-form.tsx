"use client";
import { logIn, signUp } from "@/actions/actions";
import { useActionState } from "react";
import AuthFormButton from "./auth-form-button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type AuthFormProps = {
	type: "login" | "signup";
};

export default function AuthForm({ type }: AuthFormProps) {
	// Use form status change to useActionState in react 19
	const [state, formAction] = useActionState(
		async (prevState: unknown, formData: FormData) => {
			if (type === "login") {
				return await logIn(formData);
			} else {
				return await signUp(formData);
			}
		},
		null
	);

	return (
		<form action={formAction} className="flex flex-col gap-y-2 w-full max-w-sm">
			<Label htmlFor="email">Email</Label>
			<Input
				className="border border-gray-950"
				id="email"
				type="email"
				name="email"
				required
				defaultValue={"example@gmail.com"}
			/>
			<Label htmlFor="password">Password</Label>
			<Input
				className="border border-gray-950"
				id="password"
				type="password"
				name="password"
				required
				defaultValue={"example"}
			/>
			{state?.message && <p className="text-red-500">{state.message}</p>}
			<AuthFormButton type={type} />
		</form>
	);
}
