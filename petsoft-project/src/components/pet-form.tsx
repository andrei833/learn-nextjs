"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePetContext } from "@/lib/hooks";
import { petFormSchema } from "@/lib/validationSchemas";
import { useActionState } from "react";
import z from "zod";
import PetFormButton from "./pet-form-button";
import { Textarea } from "./ui/textarea";

type PetFormProps = {
	actionType: "add" | "edit";
	onFormSubmission: () => void;
};

type Errors = {
	name?: string[];
	ownerName?: string[];
	imageUrl?: string[];
	age?: string[];
	notes?: string[];
};

type FormValues = z.infer<typeof petFormSchema>;

type FormState = {
	values: FormValues;
	errors: Errors;
};

export default function PetForm({
	actionType,
	onFormSubmission,
}: PetFormProps) {
	const { selectedPet, handleEditPet, handleAddPet } = usePetContext();

	const initialState: FormState = {
		values: {
			name: actionType === "edit" ? selectedPet?.name ?? "" : "",
			ownerName: actionType === "edit" ? selectedPet?.ownerName ?? "" : "",
			imageUrl: actionType === "edit" ? selectedPet?.imageUrl ?? "" : "",
			age: actionType === "edit" ? selectedPet?.age ?? 0 : 0,
			notes: actionType === "edit" ? selectedPet?.notes ?? "" : "",
		},
		errors: {},
	};

	const handleSubmit = async (previousState: FormState, formData: FormData) => {
		const submittedData = {
			name: formData.get("name") as string,
			ownerName: formData.get("ownerName") as string,
			imageUrl: formData.get("imageUrl") as string,
			age: Number(formData.get("age")),
			notes: formData.get("notes") as string,
		};

		const result = petFormSchema.safeParse(submittedData);

		if (!result.success) {
			return {
				values: {
					name: submittedData.name,
					ownerName: submittedData.ownerName,
					imageUrl: submittedData.imageUrl,
					age: submittedData.age,
					notes: submittedData.notes,
				},
				errors: z.flattenError(result.error).fieldErrors,
			};
		}

		try {
			onFormSubmission();

			if (actionType === "edit") {
				handleEditPet(selectedPet?.id ?? "", result.data);
			} else {
				handleAddPet(result.data);
			}

			const newState: FormState = {
				values:
					actionType === "add"
						? {
								name: "",
								ownerName: "",
								imageUrl: "",
								age: 0,
								notes: "",
						  }
						: previousState.values,
				errors: {},
			};

			return newState;
		} catch {
			return {
				...previousState,
				errors: { name: ["An error occurred. Please try again."] },
			};
		}
	};

	const [state, formAction] = useActionState<FormState, FormData>(
		handleSubmit,
		initialState
	);

	return (
		<form action={formAction} className="space-y-4">
			<div className="space-y-3">
				<div className="space-y-1">
					<Label htmlFor="name">Name</Label>
					<Input
						id="name"
						name="name"
						defaultValue={state.values?.name}
						className={state.errors.name ? "border-red-500" : ""}
					/>
					{state.errors.name && (
						<p className="text-sm text-red-500">{state.errors.name[0]}</p>
					)}
				</div>

				<div className="space-y-1">
					<Label htmlFor="ownerName">Owner Name</Label>
					<Input
						id="ownerName"
						name="ownerName"
						defaultValue={state.values?.ownerName}
						className={state.errors.ownerName ? "border-red-500" : ""}
					/>
					{state.errors.ownerName && (
						<p className="text-sm text-red-500">{state.errors.ownerName[0]}</p>
					)}
				</div>

				<div className="space-y-1">
					<Label htmlFor="imageUrl">Image URL</Label>
					<Input
						id="imageUrl"
						name="imageUrl"
						defaultValue={state.values?.imageUrl}
						className={state.errors.imageUrl ? "border-red-500" : ""}
					/>
					{state.errors.imageUrl && (
						<p className="text-sm text-red-500">{state.errors.imageUrl[0]}</p>
					)}
				</div>

				<div className="space-y-1">
					<Label htmlFor="age">Age</Label>
					<Input
						id="age"
						name="age"
						type="number"
						defaultValue={state.values?.age.toString()}
						className={state.errors.age ? "border-red-500" : ""}
					/>
					{state.errors.age && (
						<p className="text-sm text-red-500">{state.errors.age[0]}</p>
					)}
				</div>

				<div className="space-y-1">
					<Label htmlFor="notes">Notes</Label>
					<Textarea
						id="notes"
						name="notes"
						defaultValue={state.values?.notes}
						className={state.errors.notes ? "border-red-500" : ""}
					/>
					{state.errors.notes && (
						<p className="text-sm text-red-500">{state.errors.notes[0]}</p>
					)}
				</div>
			</div>

			<PetFormButton actionType={actionType} />
		</form>
	);
}
