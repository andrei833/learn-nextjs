import { useRef, useState } from "react";
import { useItemsStore } from "../Stores/itemsStore";
import Button from "./Button";

function AddItemForm() {
	const { handleAddItem } = useItemsStore();
	const [itemText, setItemText] = useState("");
	const inputRef = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!itemText.trim()) {
			alert("Please enter an item name.");
			inputRef.current.focus();
			return;
		}

		handleAddItem(itemText);
		setItemText("");
		inputRef.current.focus();
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>Add an item</h2>
			<input
				ref={inputRef}
				autoFocus={true}
				value={itemText}
				onChange={(e) => setItemText(e.target.value)}
			/>
			<Button type="primary" text="Add to list" />
		</form>
	);
}

export default AddItemForm;
