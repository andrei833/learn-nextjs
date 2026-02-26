import { useMemo, useState } from "react";
import Select from "react-select";
import { useItemsStore } from "../Stores/itemsStore";
import EmptyView from "./EmptyView";

const sortingOptions = [
	{ label: "Sort by default", value: "default" },
	{ label: "Sort by packed", value: "packed" },
	{ label: "Sort by unpacked", value: "unpacked" },
];

export default function ItemList() {
	const { items, handleDeleteItem, handleToggleItem } = useItemsStore();
	const [sortBy, setSortBy] = useState("default");

	const sortedItems = useMemo(() => {
		return [...items].sort((a, b) => {
			if (sortBy === "packed") {
				return b.checked - a.checked;
			} else if (sortBy === "unpacked") {
				return a.checked - b.checked;
			}
			return 0;
		});
	}, [items, sortBy]);

	return (
		<ul className="item-list">
			{items.length === 0 && <EmptyView />}

			{items.length > 0 && (
				<section className="sorting">
					<Select
						value={sortingOptions.find((opt) => opt.value === sortBy)}
						onChange={(option) => setSortBy(option.value)}
						options={sortingOptions}
					/>
				</section>
			)}

			{sortedItems.map((item) => (
				<Item
					key={item.id}
					item={item}
					onDeleteItem={handleDeleteItem}
					onToggleItem={handleToggleItem}
				/>
			))}
		</ul>
	);
}

function Item({ item, onDeleteItem, onToggleItem }) {
	return (
		<li className="item">
			<label>
				<input
					type="checkbox"
					checked={item.checked}
					onChange={() => onToggleItem(item.id)}
				/>
				{item.name}
			</label>
			<button onClick={() => onDeleteItem(item.id)}>❌</button>
		</li>
	);
}
