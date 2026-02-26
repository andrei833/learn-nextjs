import { useEffect, useState } from "react";
import { TFeedbackItem } from "../lib/types";

export function useFeedbackItems(): {
	feedbackItems: TFeedbackItem[];
	isLoading: boolean;
	errorMessage: string;
	setFeedbackItems: React.Dispatch<React.SetStateAction<TFeedbackItem[]>>;
} {
	const [feedbackItems, setFeedbackItems] = useState<TFeedbackItem[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		const fetchFeedbacks = async () => {
			setIsLoading(true);

			try {
				const response = await fetch("https://bytegrad.com/course-assets/projects/corpcomment/api/feedbacks");

				if (!response.ok) {
					throw new Error("Failed to fetch feedbacks");
				}

				const data = await response.json();
				setFeedbackItems(data.feedbacks);
			} catch (error) {
				setErrorMessage("Something went wrong while fetching feedbacks.");
				return;
			}

			setIsLoading(false);
		};

		fetchFeedbacks();
	}, []);

	return {
		feedbackItems,
		isLoading,
		errorMessage,
		setFeedbackItems,
	};
}
