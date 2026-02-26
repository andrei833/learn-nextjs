import { useJobItemsContext } from "../lib/hooks";

export default function SortingControls() {
	const { sortBy, handleChangeSortBy } = useJobItemsContext();
	return (
		<section className="sorting">
			<i className="fa-solid fa-arrow-down-short-wide"></i>
			<SortingButton
				onClick={() => handleChangeSortBy("relevant")}
				isActive={sortBy === "relevant"}
			>
				Relevant
			</SortingButton>
			<SortingButton
				onClick={() => handleChangeSortBy("recent")}
				isActive={sortBy === "recent"}
			>
				Recent
			</SortingButton>
		</section>
	);
}
type SortingButtonProps = {
	children: string;
	onClick: () => void;
	isActive: boolean;
};

function SortingButton({ children, onClick, isActive }: SortingButtonProps) {
	return (
		<button
			className={` sorting__button sorting__button--${isActive ? "active" : "inactive"}`}
			onClick={() => {
				onClick();
			}}
		>
			{children}
		</button>
	);
}
