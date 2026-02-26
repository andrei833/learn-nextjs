import { createContext, useMemo, useState } from "react";
import { useDebounced } from "../lib/hooks";

type SearchTextContextType = {
	searchText: string;
	debouncedSearchText: string;
	handleSearchTextChange: (text: string) => void;
};

export const SearchTextContext = createContext<SearchTextContextType | null>(null);

function SearchTextContextProvider({ children }: { children: React.ReactNode }) {
	const [searchText, setSearchText] = useState("");
	const [debouncedSearchText] = useDebounced(searchText, 500);

	const handleSearchTextChange = (text: string) => {
		setSearchText(text);
	};

	const contextValue = useMemo(
		() => ({ searchText, debouncedSearchText, handleSearchTextChange }),
		[searchText, debouncedSearchText]
	);

	return (
		<SearchTextContext.Provider value={contextValue}>
			{children}
		</SearchTextContext.Provider>
	);
}

export default SearchTextContextProvider;
