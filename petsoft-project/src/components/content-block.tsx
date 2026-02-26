import { cn } from "@/lib/utils";
import React from "react";

function ContentBlock({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				`bg-[#f7f8fa] shadow-sm rounded-md overflow-hidden h-full w-full`,
				className
			)}
		>
			{children}
		</div>
	);
}

export default ContentBlock;
