import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "../db";
import { env } from "../env";
import { sendEmail, verificationEmailTemplate } from "../services/resend";

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	baseURL: env.SERVER_URL,
	trustedOrigins: [env.WEB_URL],
	database: drizzleAdapter(db, {
		provider: "sqlite",
	}),
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true,
	},
	emailVerification: {
		autoSignInAfterVerification: true,
		sendOnSignIn: true,
		sendOnSignUp: true,
		sendVerificationEmail: async ({ user, url }) => {
			const template = verificationEmailTemplate(url);

			await sendEmail({
				to: user.email,
				...template,
			});
		},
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
