import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "../db";
import { env } from "../env";

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, {
		provider: "sqlite",
	}),
	emailAndPassword: {
		enabled: true,
	},
	socialProviders:
		env.BETTER_AUTH_GITHUB_CLIENT_ID && env.BETTER_AUTH_GITHUB_CLIENT_SECRET
			? {
					github: {
						clientId: env.BETTER_AUTH_GITHUB_CLIENT_ID,
						clientSecret: env.BETTER_AUTH_GITHUB_CLIENT_SECRET,
						redirectURI: `${env.SERVER_URL}/api/auth/callback/github`,
					},
				}
			: {},
});

export type Session = typeof auth.$Infer.Session;
