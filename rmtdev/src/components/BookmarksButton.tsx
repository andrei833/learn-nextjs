import { TriangleDownIcon } from "@radix-ui/react-icons";
import { useRef, useState } from "react";
import { useOnClickOutside } from "../lib/hooks";
import BookmarksPopover from "./BookmarksPopover";

export default function BookmarksButton() {
	const [isOpen, setIsOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement | null>(null);
	const popOverRef = useRef<HTMLDivElement | null>(null);

	useOnClickOutside([buttonRef, popOverRef], () => {
		setIsOpen(false);
	});

	return (
		<section>
			<button
				ref={buttonRef}
				className="bookmarks-btn"
				onClick={() => setIsOpen((prev) => !prev)}
			>
				Bookmarks <TriangleDownIcon />
			</button>
			{isOpen && <BookmarksPopover ref={popOverRef} />}
		</section>
	);
}
