import bcrypt from "bcryptjs";
import NextAuth, { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { NextResponse } from "next/server";
import { getUserByEmail } from "./server-utils";
import { credentialsSchema } from "./validationSchemas";

const config = {
	pages: {
		signIn: "/login",
	},

	providers: [
		//here we define the credentials provider ex email and password or google, github, etc.
		Credentials({
			async authorize(credentials) {
				// runs on login

				const validatedData = credentialsSchema.safeParse({
					email: credentials?.email,
					password: credentials?.password,
				});

				if (!validatedData.success) {
					console.error("Invalid credentials:", validatedData.error);
					return null;
				}

				const { email, password } = validatedData.data;

				const user = await getUserByEmail(email);
				if (!user) {
					console.error("User not found:", email);
					//we return null to set the user as not authenticated and as no user found
					return null;
				}

				const passwordMatches = await bcrypt.compare(
					password,
					user.hashedPassword
				);
				if (!passwordMatches) {
					console.error("Password mismatch for user:", email);
					return null;
				}

				return user;
			},
		}),
	],
	callbacks: {
		authorized: ({ request, auth }) => {
			// like a middleware, this runs on every request
			const isLoggedIn = Boolean(auth?.user);
			const isTryingToAccessApp = request.nextUrl.pathname.startsWith("/app");

			// Omit static asset and Next.js internal requests

			if (isTryingToAccessApp && !isLoggedIn) {
				return false;
			}

			if (!isTryingToAccessApp && isLoggedIn) {
				return NextResponse.redirect(new URL("/app/dashboard", request.url));
			}

			if (isLoggedIn && isTryingToAccessApp) {
				return true;
			}

			if (!isLoggedIn && !isTryingToAccessApp) {
				return true;
			}
			return false;
		},
		jwt: ({ token, user }) => {
			if (user) {
				token.userId = user.id!;
			}

			return token;
		},
		session: ({ session, token }) => {
			if (session.user) {
				session.user.id = token.userId;
			}
			return session;
		},
	},

	session: {
		strategy: "jwt",
		maxAge: 30 * 24 * 60 * 60, // 30 days
	},
} satisfies NextAuthConfig;

export const {
	auth,
	signIn,
	signOut,
	handlers: { GET, POST },
} = NextAuth(config);
