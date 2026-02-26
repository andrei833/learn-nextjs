import { createContext } from "react";
import { useJobItems, useLocalStorage } from "../lib/hooks";
import { JobItemExpanded } from "../lib/types";

type BookmarksContext = {
	bookmarkedIds: number[];
	bookmarkedJobItems: JobItemExpanded[];
	isLoading: boolean;
	handleBookmarkToggle: (jobItemId: number) => void;
};

export const BookmarksContext = createContext<BookmarksContext | null>(null);

type BookmarksContextTypeProviderProps = {
	children: React.ReactNode;
};

function BookmarksContextProvider({ children }: BookmarksContextTypeProviderProps) {
	const [bookmarkedIds, setBookmarkedIds] = useLocalStorage<number[]>("bookmarkedIds");

	const { jobItems: bookmarkedJobItems, isLoading } = useJobItems(bookmarkedIds);

	const handleBookmarkToggle = (jobItemId: number) => {
		if (bookmarkedIds.includes(jobItemId)) {
			setBookmarkedIds((prev) => prev.filter((id) => id !== jobItemId));
		} else {
			setBookmarkedIds((prev) => [...prev, jobItemId]);
		}
	};

	return (
		<BookmarksContext.Provider
			value={{
				bookmarkedIds,
				bookmarkedJobItems,
				isLoading,
				handleBookmarkToggle,
			}}
		>
			{children}
		</BookmarksContext.Provider>
	);
}

export default BookmarksContextProvider;
