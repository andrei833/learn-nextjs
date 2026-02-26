import z from "zod";
import { DEFAULT_PET_IMAGE_URL } from "./constants";

export const credentialsSchema = z.object({
	email: z.email(),
	password: z.string().min(3),
});

export const petIdSchema = z.cuid();

export const petFormSchema = z
	.object({
		name: z.string().trim().min(1, { message: "Name is required" }).max(100),
		ownerName: z
			.string()
			.trim()
			.min(1, { message: "Owner name is required" })
			.max(100),
		imageUrl: z.union([
			z.literal(""),
			z.url({ message: "Image url must be a valid url" }),
		]),
		age: z.coerce
			.number<number>()
			.int()
			.positive("Age should be greater than 0")
			.max(99999),
		notes: z.union([z.literal(""), z.string().trim().max(1000)]),
	})
	.transform((data) => ({
		...data,
		imageUrl: data.imageUrl || DEFAULT_PET_IMAGE_URL,
	}));

export type TPetForm = z.infer<typeof petFormSchema>;

export type TCredentials = z.infer<typeof credentialsSchema>;
