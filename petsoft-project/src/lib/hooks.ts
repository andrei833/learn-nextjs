import { PetContext } from "@/contexts/pet-context-provider";
import { SearchContext } from "@/contexts/search-context-provider";
import { useContext } from "react";

export function useSafeContext<T>(context: React.Context<T | null>): T {
	//Find a way to check if the function is called on the server or client

	const value = useContext(context);
	if (value === null) {
		throw new Error("useSafeContext must be used within its Provider");
	}
	return value;
}

export const usePetContext = () => useSafeContext(PetContext);
export const useSearchContext = () => useSafeContext(SearchContext);
