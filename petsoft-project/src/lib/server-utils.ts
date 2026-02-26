import { Pet, User } from "@prisma/client";
import { redirect } from "next/navigation";
import "server-only"; // Ensure this file is treated as a server-only module
import { auth } from "./auth";
import { prisma } from "./db";

export async function checkAuth() {
	const session = await auth();
	if (!session?.user) {
		redirect("/login");
	}
	if (!session) {
		redirect("/login");
	}
	return session;
}

export async function getUserByEmail(email: string) {
	const user = await prisma.user.findUnique({
		where: { email },
	});

	return user;
}

export async function getPetByPetId(petId: Pet["id"]) {
	const pet = await prisma.pet.findUnique({
		where: { id: petId },
	});

	return pet;
}

export async function getPetsByUserId(userId: User["id"]) {
	const pets = await prisma.pet.findMany({
		where: { userId },
	});

	return pets;
}
