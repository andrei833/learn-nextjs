import { isRedirectError } from "next/dist/client/components/redirect-error";

type Options<T> = {
	actionFn: () => Promise<T>;
	successMessage?: string;
};

const handleError = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	} else if (typeof error === "string") {
		return error;
	}
	if (error && typeof error === "object" && "message" in error) {
		return (error as { message: string }).message;
	}
	return "An unexpected error occurred.";
};

const executeAction = async <T>({
	actionFn,
	successMessage = "The actions was successful",
}: Options<T>): Promise<{ success: boolean; message: string }> => {
	try {
		await actionFn();

		return {
			success: true,
			message: successMessage,
		};
	} catch (error) {
		if (isRedirectError(error)) {
			throw error;
		}

		return {
			success: false,
			message: handleError(error),
		};
	}
};

export { executeAction };
