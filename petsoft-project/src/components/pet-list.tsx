"use client";
import { usePetContext, useSearchContext } from "@/lib/hooks";
import { Pet } from "@prisma/client";
import Image from "next/image";

function PetList() {
	const { pets, selectedPetId, handleChangeSelectedPetId } = usePetContext();
	const { searchQuery } = useSearchContext();

	const filteredPets = pets.filter((pet) =>
		pet.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	return (
		<ul className="bg-white border-b border-light">
			{filteredPets.map((pet) => (
				<li key={pet.id}>
					<PetCard
						pet={pet}
						onClick={() => handleChangeSelectedPetId(pet.id)}
						active={pet.id === selectedPetId}
					/>
				</li>
			))}
		</ul>
	);
}

function PetCard({
	pet,
	onClick,
	active,
}: {
	pet: Pet;
	onClick: () => void;
	active: boolean;
}) {
	return (
		<button
			className={`flex h-[70px] w-full cursor-pointer items-center px-5 text-base gap-3 hover:bg-[#eff1f2] focus:bg-[#eff1f2] transition ${
				active ? "bg-[#eff1f2]" : ""
			}`}
			onClick={onClick}
		>
			<Image
				src={pet.imageUrl}
				alt="Pet Placeholder"
				width={45}
				height={45}
				className="rounded-full object-cover w-[45px] h-[45px] "
			/>
			<p className="font-semibold">{pet.name}</p>
		</button>
	);
}

export default PetList;
