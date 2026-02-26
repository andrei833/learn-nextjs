import { useContext } from "react";
import { FeedbackItemsContext } from "../contexts/FeedbackItemsContextProvider";

function useFeedbackItemsContext() {
	const context = useContext(FeedbackItemsContext);
	if (!context) {
		throw new Error("useFeedbackItemsContexts must be used within a FeedbackItemsContextProvider");
	}
	return context;
}

export default useFeedbackItemsContext;
