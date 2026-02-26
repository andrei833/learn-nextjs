import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import { useJobItemsContext } from "../lib/hooks";
import { PageDirection } from "../lib/types";

export default function PaginationControls() {
	const { currentPage, totalNumberOfPages, handleChangePage } = useJobItemsContext();
	return (
		<section className="pagination">
			{currentPage > 1 && (
				<PaginationButton
					direction="prev"
					onClick={() => handleChangePage("prev")}
					currentPage={currentPage}
				/>
			)}
			{currentPage < totalNumberOfPages && (
				<PaginationButton
					direction="next"
					onClick={() => handleChangePage("next")}
					currentPage={currentPage}
				/>
			)}
		</section>
	);
}

type PaginationButtonProps = {
	direction: PageDirection;
	onClick: () => void;
	currentPage: number;
};

function PaginationButton({ direction, onClick, currentPage }: PaginationButtonProps) {
	return (
		<button
			className={`pagination__button pagination__button--${direction}`}
			onClick={(e) => {
				onClick();
				e.currentTarget.blur();
			}}
		>
			<>
				{direction === "prev" && (
					<>
						<ArrowLeftIcon /> Page {currentPage - 1}
					</>
				)}

				<>
					{direction === "next" && (
						<>
							Page {currentPage + 1}
							<ArrowRightIcon />
						</>
					)}
				</>
			</>
		</button>
	);
}
