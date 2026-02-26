import { useEffect } from "react";
import HashtagList from "./Components/hashtag/HashtagList";
import Container from "./Components/layout/Container";
import Footer from "./Components/layout/Footer";
import { useFeedbackItemsStore } from "./stores/feedbackItemsStore";

function App() {
	const fetchFeedbackItems = useFeedbackItemsStore(
		(state) => state.fetchFeedbackItems
	);

	useEffect(() => {
		fetchFeedbackItems();
	}, [fetchFeedbackItems]);

	return (
		<div className="app">
			<Footer />
			<Container />
			<HashtagList />
		</div>
	);
}

export default App;
