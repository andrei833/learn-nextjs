import { useItemsStore } from "../Stores/itemsStore";
import Button from "./Button";

function ButtonGroup() {
	const {
		handleMarkAllItemsAsComplete,
		handleMarkAllItemsAsIncomplete,
		handleResetToInitialItems,
		handleRemoveAllItems,
	} = useItemsStore();

	const secondaryButtons = [
		{
			text: "Mark All Items as Done",
			onClick: handleMarkAllItemsAsComplete,
		},
		{
			text: "Mark All Items as Incomplete",
			onClick: handleMarkAllItemsAsIncomplete,
		},
		{
			text: "Reset to initial Items",
			onClick: handleResetToInitialItems,
		},
		{
			text: "Remove All Items",
			onClick: handleRemoveAllItems,
		},
	];

	return (
		<section className="button-group">
			{secondaryButtons.map((button) => (
				<Button
					key={button.text + button.onClick.toString()}
					text={button.text}
					onClick={button.onClick}
				/>
			))}
		</section>
	);
}

export default ButtonGroup;
