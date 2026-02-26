import { useState } from "react";
import { MAX_CHAR_COUNT } from "../../lib/constants";

type FeedbackFormProps = {
	onAddToList: (text: string) => void;
};

function FeedbackForm({ onAddToList }: FeedbackFormProps): React.ReactNode {
	const [text, setText] = useState("");
	const [showValidIndicator, setShowValidIndicator] = useState(false);
	const [showInvalidIndicator, setShowInvalidIndicator] = useState(false);
	const charCount = MAX_CHAR_COUNT - text.length;

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		//explain why we use event.target.value
		// event.target.value is the current value of the textarea

		// when the user types in the textarea, it updates the text state
		// this is how we make the textarea a controlled component
		// controlled component means that the value of the textarea is controlled by React state
		// so when the user types, the state updates and the textarea re-renders with the new value
		// this is how we can limit the number of characters in the textarea

		//And the target is where the event happened, in this case, the textarea
		if (event.target.value.length <= MAX_CHAR_COUNT) {
			setText(event.target.value);
		}
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		//check for # in text
		const hasHashtag = text.includes("#");
		if (hasHashtag && text.length >= 5) {
			setShowValidIndicator(true);
			setTimeout(() => {
				setShowValidIndicator(false);
			}, 2000);
		} else {
			setShowInvalidIndicator(true);
			setTimeout(() => {
				setShowInvalidIndicator(false);
			}, 2000);
			return;
		}

		onAddToList(text);
		setText("");
	};

	return (
		<form
			className={`form 
				${showInvalidIndicator ? "form--invalid" : ""} 
				${showValidIndicator ? "form--valid" : ""}`}
			onSubmit={handleSubmit}
		>
			<textarea value={text} id="feedback-textarea" placeholder="blabalba" spellCheck={false} onChange={handleChange} />
			<label htmlFor="feedback-textarea">Enter your feedback here, remember to #hashtag the company</label>
			<div>
				<p className="u-italic">{charCount}</p>
				<button type="submit" className="btn" disabled={text.length === 0}>
					<span>Submit</span>
				</button>
			</div>
		</form>
	);
}

export default FeedbackForm;
