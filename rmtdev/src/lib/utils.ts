import toast from "react-hot-toast";

export const handleError = (error: unknown) => {
	if (error instanceof Error) return toast.error(error.message);
	else return toast.error("unknown error");
};
