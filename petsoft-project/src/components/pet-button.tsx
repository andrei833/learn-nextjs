"use client";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { flushSync } from "react-dom";
import PetForm from "./pet-form";
import { Button } from "./ui/button";

export default function PetButton({
	onClick,
	children,
	actionType,
	disabled = false,
}: {
	onClick?: () => void;
	children?: React.ReactNode;
	actionType: "add" | "edit" | "checkout";
	disabled?: boolean;
}) {
	const [isFormOpen, setIsFormOpen] = useState(false);

	if (actionType === "checkout") {
		return (
			<Button variant={"secondary"} onClick={onClick} disabled={disabled}>
				{children || "Checkout"}
			</Button>
		);
	}

	if (actionType === "add" || actionType === "edit") {
		return (
			<Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
				<DialogDescription></DialogDescription>
				<DialogTrigger asChild>
					{actionType === "add" ? (
						<Button size="icon" disabled={disabled}>
							<PlusIcon className="h-6 w-6" />
						</Button>
					) : (
						<Button variant={"secondary"} disabled={disabled}>
							{children || "Edit"}
						</Button>
					)}
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>
							{actionType === "add" ? "Add a new pet" : "Edit pet"}
						</DialogTitle>
					</DialogHeader>
					<PetForm
						actionType={actionType}
						onFormSubmission={() => {
							flushSync(() => setIsFormOpen(false));
						}}
					/>
				</DialogContent>
			</Dialog>
		);
	}
}
