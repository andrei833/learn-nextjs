import { createContext, useCallback, useMemo, useState } from "react";
import { RESULTS_PER_PAGE } from "../lib/constants";
import { useSearchQuerry, useSearchTextContext } from "../lib/hooks";
import { JobItem, PageDirection, SortBy } from "../lib/types";

type JobItemsContext = {
	jobItems: JobItem[] | undefined;
	isLoading: boolean;
	totalNumberOfResults: number;
	totalNumberOfPages: number;
	currentPage: number;
	sortBy: SortBy;
	jobItemsSortedAndSliced: JobItem[];
	handleChangePage: (direction: PageDirection) => void;
	handleChangeSortBy: (newSortBy: SortBy) => void;
};

export const JobItemsContext = createContext<JobItemsContext | null>(null);

type JobItemsContextTypeProviderProps = {
	children: React.ReactNode;
};

function JobItemsContextProvider({
	children,
}: JobItemsContextTypeProviderProps) {
	const { debouncedSearchText } = useSearchTextContext(); // Assuming this is a custom hook that returns the debounced search text
	//state

	const { jobItems, isLoading } = useSearchQuerry(debouncedSearchText);
	const [currentPage, setCurrentPage] = useState(1);
	const [sortBy, setSortBy] = useState<SortBy>("relevant");

	//derived state / computed state
	const totalNumberOfResults = jobItems?.length || 0;
	const totalNumberOfPages = totalNumberOfResults / RESULTS_PER_PAGE;
	const jobItemsSorted = useMemo(() => {
		//use copy of jobItems to avoid mutating the original array
		//and to be sure that jobitemsSortedandSliced will be rerendered
		return [...(jobItems || [])].sort((a, b) => {
			if (sortBy === "relevant") {
				return b.relevanceScore - a.relevanceScore;
			} else if (sortBy === "recent") {
				return a.daysAgo - b.daysAgo;
			}
			return 0;
		});
	}, [jobItems, sortBy]);

	const jobItemsSortedAndSliced = useMemo(() => {
		const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;
		const endIndex = startIndex + RESULTS_PER_PAGE;
		return jobItemsSorted.slice(startIndex, endIndex);
	}, [jobItemsSorted, currentPage]);

	//event handlers / actions

	//change to use useCallback to avoid unnecessary re-renders
	const handleChangePage = useCallback((direction: PageDirection) => {
		if (direction === "next") {
			setCurrentPage((prev) => prev + 1);
		} else if (direction === "prev") {
			setCurrentPage((prev) => prev - 1);
		}
	}, []);
	const handleChangeSortBy = useCallback((newSortBy: SortBy) => {
		setCurrentPage(1);
		setSortBy(newSortBy);
	}, []);

	const contextValue = useMemo(() => {
		return {
			jobItems,
			isLoading,
			totalNumberOfResults,
			totalNumberOfPages,
			currentPage,
			sortBy,
			jobItemsSortedAndSliced,
			handleChangePage,
			handleChangeSortBy,
		};
	}, [
		jobItems,
		isLoading,
		totalNumberOfResults,
		totalNumberOfPages,
		currentPage,
		sortBy,
		jobItemsSortedAndSliced,
		handleChangePage,
		handleChangeSortBy,
	]);

	return (
		<JobItemsContext.Provider value={contextValue}>
			{children}
		</JobItemsContext.Provider>
	);
}

export default JobItemsContextProvider;
