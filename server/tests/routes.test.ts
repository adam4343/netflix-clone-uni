import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import express from "express";
import type { Server } from "node:http";

beforeAll(() => {
	process.env.BETTER_AUTH_SECRET = "test-secret";
	process.env.DATABASE_URL = "file::memory:";
});

describe("server routes", () => {
	let baseUrl: string;
	let server: Server;

	beforeAll(async () => {
		const [{ favoritesRouter }, { mediaRouter }] = await Promise.all([
			import("../src/routes/favorites"),
			import("../src/routes/media"),
		]);
		const app = express();

		app.use(express.json());
		app.use("/api/favorites", favoritesRouter);
		app.use("/api/media", mediaRouter);

		server = app.listen(0);
		await new Promise<void>((resolve) => {
			server.once("listening", resolve);
		});

		const address = server.address();

		if (!address || typeof address === "string") {
			throw new Error("Could not start route test server.");
		}

		baseUrl = `http://127.0.0.1:${address.port}`;
	});

	afterAll(async () => {
		await new Promise<void>((resolve, reject) => {
			server.close((error) => {
				if (error) {
					reject(error);
					return;
				}

				resolve();
			});
		});
	});

	test("returns 400 for invalid media ids", async () => {
		const response = await fetch(`${baseUrl}/api/media/movie/not-a-number`);
		const payload = await response.json();

		expect(response.status).toBe(400);
		expect(payload).toMatchObject({
			error: {
				code: "VALIDATION_ERROR",
			},
		});
	});

	test("returns 401 when favorites are requested without a session", async () => {
		const response = await fetch(`${baseUrl}/api/favorites`);
		const payload = await response.json();

		expect(response.status).toBe(401);
		expect(payload).toEqual({
			error: {
				code: "UNAUTHORIZED",
				message: "You must be signed in to use this endpoint.",
			},
		});
	});
});
