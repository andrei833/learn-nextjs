"use client";
import { addPet, deletePet, editPet } from "@/actions/actions";
import { PetEssentials } from "@/lib/types";
import { Pet } from "@prisma/client";
import { createContext, ReactNode, useOptimistic, useState } from "react";
import { toast } from "sonner";

type TPetContext = {
	pets: Pet[];
	selectedPet: Pet | undefined;
	selectedPetId: Pet["id"] | null;
	currentPetCount: number;
	handleAddPet: (newPet: PetEssentials) => Promise<void>;
	handleEditPet: (petId: Pet["id"], updatedPet: PetEssentials) => Promise<void>;
	handleCheckout: () => Promise<void>;
	handleChangeSelectedPetId: (id: Pet["id"]) => void;
};

export const PetContext = createContext<TPetContext | null>(null);

type PetContextProviderProps = {
	data: Pet[];
	children: ReactNode;
};

function PetContextProvider({ data, children }: PetContextProviderProps) {
	const [optimisticPets, setOptimisticPets] = useOptimistic(
		data,
		(prevPets, { action, payload }) => {
			switch (action) {
				case "add":
					return [...prevPets, payload];
				case "edit":
					return prevPets.map((pet) =>
						pet.id === payload.id ? { ...pet, ...payload } : pet
					);
				case "delete":
					return prevPets.filter((pet) => pet.id !== payload.id);
				default:
					return prevPets;
			}
		}
	);
	const [selectedPetId, setSelectedPetId] = useState<Pet["id"] | null>(null);

	const selectedPet = optimisticPets.find((pet) => pet.id === selectedPetId);
	const currentPetCount = optimisticPets.length;

	const handleCheckout = async () => {
		setSelectedPetId(null);
		if (selectedPet) {
			setOptimisticPets({ action: "delete", payload: { id: selectedPet.id } });
		}
		const error = await deletePet(selectedPet!.id);
		if (error) {
			toast.warning("Error deleting pet: " + error.message);
		}
	};

	const handleChangeSelectedPetId = (petId: Pet["id"]) => {
		setSelectedPetId(petId);
	};

	const handleAddPet = async (newPet: PetEssentials) => {
		setOptimisticPets({
			action: "add",
			payload: { id: Date.now(), ...newPet }, // TODO: find a fix
		});
		const error = await addPet(newPet);
		if (error) {
			toast.warning("Error adding pet: " + error.message);
		}
	};

	const handleEditPet = async (petId: Pet["id"], newPetData: PetEssentials) => {
		setOptimisticPets({
			action: "edit",
			payload: { id: petId, ...newPetData },
		});
		const error = await editPet(selectedPet!.id, newPetData);
		if (error) {
			toast.warning("Error editing pet: " + error.message);
		}
	};

	return (
		<PetContext.Provider
			value={{
				pets: optimisticPets,
				selectedPetId,
				handleChangeSelectedPetId,
				handleCheckout,
				handleAddPet,
				handleEditPet,
				selectedPet,
				currentPetCount,
			}}
		>
			{children}
		</PetContext.Provider>
	);
}

export default PetContextProvider;
