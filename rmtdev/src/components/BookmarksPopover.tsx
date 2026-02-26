import { forwardRef } from "react";
import { createPortal } from "react-dom";
import { useBookmarksContext } from "../lib/hooks";
import JobList from "./JobList";

type BookmarksPopoverProps = {};

const BookmarksPopover = forwardRef<HTMLDivElement, BookmarksPopoverProps>((_, ref) => {
	const { bookmarkedJobItems, isLoading } = useBookmarksContext();
	return createPortal(
		<div className="bookmarks-popover" ref={ref}>
			{!isLoading && bookmarkedJobItems.length === 0 && (
				<p style={{ textAlign: "center", marginTop: "1rem", color: "#888" }}>
					Bookmark something!
				</p>
			)}
			<JobList jobItems={bookmarkedJobItems} isLoading={isLoading} />
		</div>,
		document.body
	);
});

export default BookmarksPopover;
