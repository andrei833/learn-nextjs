import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const sleep = async (ms: number, variance: number = 1) => {
	//make a function that returns a positive numver or a negative number between -variance and variance
	const randomTime = ms + Math.floor(Math.random() * variance * 2) - variance;
	if (randomTime < 0) {
		return new Promise((resolve) => setTimeout(resolve, 0));
	}
	return new Promise((resolve) => setTimeout(resolve, randomTime));
};
