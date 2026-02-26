"use server";

import { signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { checkAuth, getPetByPetId } from "@/lib/server-utils";
import { PetEssentials } from "@/lib/types";
import { sleep } from "@/lib/utils";
import {
	credentialsSchema,
	petFormSchema,
	petIdSchema,
} from "@/lib/validationSchemas";
import { Pet, Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import z from "zod";

export async function logIn(formData: FormData) {
	const validatedData = credentialsSchema.safeParse({
		email: formData.get("email"),
		password: formData.get("password"),
	});
	if (!validatedData.success) {
		return {
			message: "Invalid login data",
		};
	}
	try {
		await signIn("credentials", validatedData.data);
	} catch (error) {
		if (error instanceof AuthError) {
			switch (error.type) {
				case "CredentialsSignin":
					return {
						message: "Invalid email or password",
					};

				default:
					return {
						message: "An unknown error occurred",
					};
			}
		}

		throw error;
	}
}

export async function signUp(formData: FormData) {
	const validatedData = credentialsSchema.safeParse({
		email: formData.get("email"),
		password: formData.get("password"),
	});
	if (!validatedData.success) {
		return {
			message: "Invalid signup data",
		};
	}
	const hashedPassword = await bcrypt.hash(validatedData.data.password, 10);

	try {
		const createdUser = await prisma.user.create({
			data: {
				email: validatedData.data.email,
				hashedPassword,
			},
		});

		if (createdUser) {
			await logIn(formData);
		}
	} catch (error) {
		if (error instanceof Prisma.PrismaClientKnownRequestError) {
			switch (error.code) {
				case "P2002":
					return {
						message: "Email already exists",
					};
			}
		}
		if (error instanceof AuthError) {
			switch (error.type) {
				case "CredentialsSignin":
					return {
						message: "Invalid email or password",
					};
				default:
					return {
						message: "An unknown error occurred",
					};
			}
		}
		throw error;
	}
}

export async function logOut() {
	await checkAuth();
	await signOut();
}

export async function addPet(newPetData: PetEssentials) {
	await sleep(1500);

	const session = await checkAuth();

	const validatedData = petFormSchema.safeParse(newPetData);
	if (!validatedData.success) {
		return {
			message: "Invalid pet data",
		};
	}

	try {
		await prisma.pet.create({
			data: {
				...validatedData.data,
				user: {
					connect: {
						id: session.user.id,
					},
				},
			},
		});
	} catch {
		return {
			message: "Could not add pet",
		};
	}

	revalidatePath("/app", "layout");
}

export async function editPet(id: Pet["id"], updatedPetData: PetEssentials) {
	const validatedData = petFormSchema.safeParse(updatedPetData);

	const session = await checkAuth();

	if (!validatedData.success) {
		return {
			message: "Invalid pet data",
		};
	}

	const validatedPetId = petIdSchema.safeParse(id);
	if (!validatedPetId.success) {
		return {
			message: "Invalid pet ID",
		};
	}

	const pet = await getPetByPetId(validatedPetId.data);

	if (!pet) {
		return {
			message: "Pet not found",
		};
	}
	if (pet.userId !== session.user.id) {
		return {
			message: "You are not authorized to edit this pet",
		};
	}

	await sleep(1500);
	try {
		await prisma.pet.update({
			where: { id: validatedPetId.data },
			data: validatedData.data,
		});
	} catch {
		return {
			message: "Could not edit pet",
		};
	}

	revalidatePath("/app", "layout");
}

export async function deletePet(petId: Pet["id"]) {
	await sleep(1500);
	//auth check

	const session = await checkAuth();

	//validate petId
	const validatedPetId = petIdSchema.safeParse(petId);
	if (!validatedPetId.success) {
		return {
			message: "Invalid pet ID",
			errors: z.treeifyError(validatedPetId.error),
		};
	}
	//authorization check

	const pet = await getPetByPetId(validatedPetId.data);

	if (!pet) {
		return {
			message: "Pet not found",
		};
	}
	if (pet.userId !== session.user.id) {
		return {
			message: "You are not authorized to delete this pet",
		};
	}

	//mutation
	try {
		await prisma.pet.delete({
			where: { id: validatedPetId.data },
		});
	} catch {
		return {
			message: "Could not delete pet",
		};
	}

	revalidatePath("/app", "layout");
}
