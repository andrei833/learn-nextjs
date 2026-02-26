import { useQueries, useQuery } from "@tanstack/react-query";
import { useContext, useEffect, useState } from "react";
import { ActiveIdContext } from "../contexts/ActiveIdContextProvider";
import { BookmarksContext } from "../contexts/BookmarksContextProvider";
import { JobItemsContext } from "../contexts/JobItemsContextProvider";
import { SearchTextContext } from "../contexts/SearchTextContextProvider";
import { BASE_API_URL } from "./constants";
import { JobItem, JobItemExpanded } from "./types";
import { handleError } from "./utils";

type JobDetailsApiResponse = JobItemExpanded;

const fetchJobDetails = async (activeId: number): Promise<JobDetailsApiResponse> => {
	const response = await fetch(`${BASE_API_URL}/${activeId}`);
	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.description);
	}
	const data = await response.json();
	return data?.jobItem;
};

export function useActiveJobDetails(activeId: number | null) {
	const { data, isInitialLoading } = useQuery(
		["active-job", activeId],
		() => {
			if (activeId) return fetchJobDetails(activeId);
			else return null;
		},
		{
			staleTime: 1000 * 60 * 60, // Cache for 1h
			refetchOnWindowFocus: false,
			retry: false,
			enabled: Boolean(activeId), // Only run if activeId is not null
			onError: (error) => handleError(error),
		}
	);
	return {
		activeJob: data || null,
		isLoading: isInitialLoading,
	} as const;
}

type JobItemsApiResponse = {
	public: boolean;
	sorted: boolean;
	jobItems: JobItem[];
};

const fetchSearchQuerry = async (searchText: string): Promise<JobItemsApiResponse> => {
	const response = await fetch(`${BASE_API_URL}?search=${searchText}`);
	if (!response.ok) {
		const errorData = await response.json();
		throw new Error(errorData.description);
	}
	const data = await response.json();
	return data;
};

export function useSearchQuerry(searchText: string) {
	const { data, isInitialLoading } = useQuery(
		["job-items", searchText],
		() => {
			return fetchSearchQuerry(searchText);
		},
		{
			staleTime: 1000 * 60 * 60, // Cache for 1h
			refetchOnWindowFocus: false,
			retry: false,
			enabled: Boolean(searchText),
			onError: (error) => handleError(error),
		}
	);

	return {
		jobItems: data?.jobItems,
		isLoading: isInitialLoading,
	} as const;
}

export function useJobItems(ids: number[]) {
	const results = useQueries({
		queries: ids.map((id) => ({
			queryKey: ["job-item", id],
			queryFn: () => fetchJobDetails(id),
			staleTime: 1000 * 60 * 60, // Cache for 1h
			refetchOnWindowFocus: false,
			retry: false,
			enabled: Boolean(id), // Only run if activeId is not null
			onError: handleError,
		})),
	});
	const jobItems = results
		.map((result) => result.data)
		.filter((jobItem) => jobItem !== undefined);

	const isLoading = results.some((result) => result.isLoading);

	return { jobItems, isLoading };
}

export function useActiveId() {
	const [activeId, setActiveId] = useState<number | null>(null);

	useEffect(() => {
		const handleHashChange = () => {
			const id = +window.location.hash.slice(1);
			setActiveId(id);
		};
		handleHashChange();

		window.addEventListener("hashchange", handleHashChange);

		return () => {
			window.removeEventListener("hashchange", handleHashChange);
		};
	}, []);

	return activeId;
}

export function useDebounced<T>(value: T, delay = 1000): [T] {
	const [debouncedValue, setDebouncedValue] = useState<T>(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [delay, value]);

	return [debouncedValue] as const;
}

export function useLocalStorage<T>(key: string, initialValue?: T) {
	const [value, setValue] = useState<T>(() =>
		JSON.parse(window.localStorage.getItem(key) || JSON.stringify(initialValue))
	);

	useEffect(() => {
		window.localStorage.setItem(key, JSON.stringify(value));
	}, [value, key]);

	return [value, setValue] as const;
}

export function useOnClickOutside(
	references: React.RefObject<HTMLElement>[],
	handler: () => void
) {
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (
				e.target instanceof HTMLElement &&
				references.every((ref) => !ref.current?.contains(e.target as Node))
			) {
				handler();
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [references, handler]);
}

export function useBookmarksContext() {
	const context = useContext(BookmarksContext);
	if (!context) {
		throw new Error("BookmarkIcon must be used within a BookmarksContextProvider");
	}
	return context;
}

export function useActiveIdContext() {
	const context = useContext(ActiveIdContext);
	if (!context) {
		throw new Error("useActiveIdContext must be used within a ActiveIdContextProvider");
	}
	return context;
}

export function useSearchTextContext() {
	const context = useContext(SearchTextContext);
	if (!context) {
		throw new Error("useActiveIdContext must be used within a ActiveIdContextProvider");
	}
	return context;
}

export function useJobItemsContext() {
	const context = useContext(JobItemsContext);
	if (!context) {
		throw new Error("useActiveIdContext must be used within a ActiveIdContextProvider");
	}
	return context;
}
