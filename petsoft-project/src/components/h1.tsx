import { cn } from "@/lib/utils";
import { ReactNode } from "react";

function H1({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<h1 className={cn(`font-medium text-2xl leading-6`, className)}>
			{children}
		</h1>
	);
}

export default H1;
