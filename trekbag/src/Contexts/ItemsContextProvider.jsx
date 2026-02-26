import { useEffect, useState } from "react";
import { initialItems } from "../lib/constants";
import { ItemsContext } from "./ItemsContext";

const ItemsContextProvider = ({ children }) => {
	const [items, setItems] = useState(
		localStorage.getItem("items")
			? JSON.parse(localStorage.getItem("items"))
			: initialItems
	);

	const handleAddItem = (newItemText) => {
		const newItem = {
			id: Date.now(),
			name: newItemText,
			checked: false,
		};
		setItems((prevItems) => [...prevItems, newItem]);
	};

	const handleDeleteItem = (id) => {
		setItems((prevItems) => prevItems.filter((item) => item.id !== id));
	};

	const handleRemoveAllItems = () => {
		setItems([]);
	};

	const handleResetToInitialItems = () => {
		setItems(initialItems);
	};

	const handleToggleItem = (id) => {
		const newItems = items.map((item) => {
			if (item.id === id) {
				return { ...item, checked: !item.checked };
			}
			return item;
		});
		setItems(newItems);
	};

	const handleMarkAllItemsAsComplete = () => {
		const newItems = items.map((item) => ({
			...item,
			checked: true,
		}));
		setItems(newItems);
	};

	const handleMarkAllItemsAsIncomplete = () => {
		const newItems = items.map((item) => ({
			...item,
			checked: false,
		}));
		setItems(newItems);
	};

	useEffect(() => {
		localStorage.setItem("items", JSON.stringify(items));
	}, [items]);

	return (
		<ItemsContext.Provider
			value={{
				items,
				setItems,
				handleAddItem,
				handleDeleteItem,
				handleRemoveAllItems,
				handleResetToInitialItems,
				handleToggleItem,
				handleMarkAllItemsAsComplete,
				handleMarkAllItemsAsIncomplete,
			}}
		>
			{children}
		</ItemsContext.Provider>
	);
};

export default ItemsContextProvider;
