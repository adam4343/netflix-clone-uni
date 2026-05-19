import { z } from "zod";

const serverEnvSchema = z.object({
	PORT: z.coerce.number().int().positive().default(3001),
	SERVER_URL: z.string().url().default("http://localhost:3001"),
	WEB_URL: z.string().url().default("http://localhost:3000"),
	DATABASE_URL: z.string().default("file:./server.db"),
	BETTER_AUTH_SECRET: z.string().min(1),
	BETTER_AUTH_GITHUB_CLIENT_ID: z.string().optional(),
	BETTER_AUTH_GITHUB_CLIENT_SECRET: z.string().optional(),
	RESEND_API_KEY: z.string().optional(),
	RESEND_FROM_EMAIL: z.string().default("Streamly <onboarding@resend.dev>"),
	TMDB_READ_ACCESS_TOKEN: z.string().optional(),
	TMDB_API_KEY: z.string().optional(),
	NODE_ENV: z
		.enum(["development", "test", "production"])
		.default("development"),
});

export const env: z.infer<typeof serverEnvSchema> = serverEnvSchema.parse(
	process.env,
);
