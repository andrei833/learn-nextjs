import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import { useBookmarksContext } from "../lib/hooks";

type BookmarkIconProps = {
	jobItemId: number;
};

export default function BookmarkIcon({ jobItemId }: BookmarkIconProps) {
	const { bookmarkedIds, handleBookmarkToggle } = useBookmarksContext();

	return (
		<button
			className="bookmark-btn"
			onClick={(e) => {
				e.preventDefault();
				e.stopPropagation();
				handleBookmarkToggle(jobItemId);
			}}
		>
			<BookmarkFilledIcon className={bookmarkedIds.includes(jobItemId) ? "filled" : ""} />
		</button>
	);
}
