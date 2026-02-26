"use client";
import { createContext, ReactNode, useState } from "react";

type SearchContext = {
	searchQuery: string;
	setSearchQuery: (query: string) => void;
	handleChangeSearchQuery: (value: string) => void;
};

export const SearchContext = createContext<SearchContext | null>(null);

type SearchContextProviderProps = {
	children: ReactNode;
};

function SearchContextProvider({ children }: SearchContextProviderProps) {
	const [searchQuery, setSearchQuery] = useState("");
	const handleChangeSearchQuery = (value: string) => {
		setSearchQuery(value);
	};
	return (
		<SearchContext.Provider
			value={{ searchQuery, setSearchQuery, handleChangeSearchQuery }}
		>
			{children}
		</SearchContext.Provider>
	);
}

export default SearchContextProvider;
