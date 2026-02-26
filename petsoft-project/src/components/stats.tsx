"use client";
import { usePetContext } from "@/lib/hooks";

function Stats() {
	const { currentPetCount } = usePetContext();
	return (
		<section>
			<p className="text-2xl font-bold leading-6">{currentPetCount}</p>
			<p className="opacity-80">current guests</p>
		</section>
	);
}

export default Stats;
