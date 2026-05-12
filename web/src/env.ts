import { z } from "zod";

const clientEnvSchema = z.object({
	NEXT_PUBLIC_SERVER_URL: z.string().url().default("http://localhost:3001"),
});

export const env: z.infer<typeof clientEnvSchema> = clientEnvSchema.parse({
	NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
});
