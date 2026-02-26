"use client";

import { usePetContext } from "@/lib/hooks";
import { Pet } from "@prisma/client";
import Image from "next/image";
import { useTransition } from "react";
import PetButton from "./pet-button";

export default function PetDetails() {
	const { selectedPet } = usePetContext();

	if (!selectedPet) {
		return <EmptyView />;
	}

	return (
		<section className="flex flex-col h-full w-full">
			<TopBar selectedPet={selectedPet} />
			<OtherDetails selectedPet={selectedPet} />
			<Notes selectedPet={selectedPet} />
		</section>
	);
}

function EmptyView() {
	return (
		<div className="flex items-center justify-center h-full w-full">
			<p className="text-gray-500 text-2xl font-medium">No pet selected</p>
		</div>
	);
}

type PetDetailsProps = {
	selectedPet: Pet;
};

function TopBar({ selectedPet }: PetDetailsProps) {
	const [isPending, startTransition] = useTransition();
	const { handleCheckout } = usePetContext();

	return (
		<div className="flex items-center bg-white px-8 py-5 border-b border-light">
			<Image
				src={selectedPet.imageUrl}
				alt="Selected Pet"
				width={75}
				height={75}
				className="rounded-full object-cover w-[75px] h-[75px]"
			/>
			<h2 className="text-3xl font-semibold leading-7 ml-5">
				{selectedPet.name}
			</h2>
			<div className="ml-auto space-x-5">
				<PetButton actionType="edit" onClick={() => {}} />
				<PetButton
					disabled={isPending}
					actionType="checkout"
					onClick={() => {
						startTransition(async () => {
							await handleCheckout();
						});
					}}
				/>
			</div>
		</div>
	);
}

function OtherDetails({ selectedPet }: PetDetailsProps) {
	return (
		<div className="grid grid-cols-2 gap-4 py-10 px-5 text-center">
			<div>
				<h3 className="text-[13px] font-medium uppercase text-zinc-700">
					Owner name
				</h3>
				<p className="mt-1 text-lg text-zinc-800">{selectedPet.ownerName}</p>
			</div>
			<div>
				<h3 className="text-[13px] font-medium uppercase text-zinc-700">Age</h3>
				<p className="mt-1 text-lg text-zinc-800">{selectedPet.age} years</p>
			</div>
		</div>
	);
}

function Notes({ selectedPet }: PetDetailsProps) {
	return (
		<section className="flex-1 bg-white px-7 py-5 rounded mb-9 mx-8 border border-light">
			{selectedPet.notes}
		</section>
	);
}
