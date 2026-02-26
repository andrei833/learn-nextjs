import { createContext, useMemo, useState } from "react";
import { useFeedbackItems } from "../hooks/useFeedbackItems";
import { TFeedbackItem } from "../lib/types";

type TFeedbackItemsContext = {
	filteredFeedbackItems: TFeedbackItem[];
	isLoading: boolean;
	errorMessage: string;
	companyList: string[];
	handleAddToList: (text: string) => Promise<void>;
	handleSelectCompany: (company: string) => void;
};

export const FeedbackItemsContext = createContext<TFeedbackItemsContext | null>(null);

function FeedbackItemsContextProvider({ children }: { children: React.ReactNode }) {
	const [selectedCompany, setSelectedCompany] = useState<string>("");
	const { feedbackItems, isLoading, errorMessage, setFeedbackItems } = useFeedbackItems();
	const filteredFeedbackItems = useMemo(
		() =>
			selectedCompany
				? feedbackItems.filter((item) => item.company.toUpperCase() === selectedCompany.toUpperCase())
				: feedbackItems,
		[selectedCompany, feedbackItems]
	);

	const handleSelectCompany = (company: string) => {
		setSelectedCompany(company);
	};

	const companyList = useMemo(
		() => feedbackItems.map((item) => item.company).filter((company, index, array) => array.indexOf(company) === index),
		[feedbackItems]
	);

	const handleAddToList = async (text: string) => {
		const companyName =
			text
				.split(" ")
				.find((word) => word.startsWith("#"))
				?.slice(1)
				.split(/[^a-zA-Z0-9]/)[0] || "Unknown";

		const newItem: TFeedbackItem = {
			id: new Date().getTime(),
			text: text,
			upvoteCount: 0,
			daysAgo: 0,
			company: companyName,
			badgeLetter: companyName?.substring(0, 1).toUpperCase(),
		};

		setFeedbackItems((prevItems) => [newItem, ...prevItems]);
		await fetch("https://bytegrad.com/course-assets/projects/corpcomment/api/feedbacks", {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json",
			},
			body: JSON.stringify(newItem),
		});
	};

	return (
		<FeedbackItemsContext.Provider
			value={{
				filteredFeedbackItems,
				isLoading,
				errorMessage,
				companyList,
				handleAddToList,
				handleSelectCompany,
			}}
		>
			{children}
		</FeedbackItemsContext.Provider>
	);
}

export default FeedbackItemsContextProvider;
