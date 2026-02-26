import { useItemsStore } from "../Stores/itemsStore";

function Counter() {
	const { items } = useItemsStore();
	const totalNumberOfItems = items.length;
	const numberOfItemsPacked = items.filter((item) => item.checked).length;

	return (
		<p>
			<b>{numberOfItemsPacked} </b> / {totalNumberOfItems} items packed
		</p>
	);
}

export default Counter;
