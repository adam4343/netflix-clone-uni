import { afterEach, describe, expect, mock, test } from "bun:test";

const originalFetch = globalThis.fetch;

afterEach(() => {
	globalThis.fetch = originalFetch;
	mock.restore();
});

describe("apiFetch", () => {
	test("throws server error messages from app error payloads", async () => {
		process.env.NEXT_PUBLIC_SERVER_URL = "http://localhost:3001";
		globalThis.fetch = mock(async () => {
			return Response.json(
				{
					error: {
						code: "VALIDATION_ERROR",
						message: "Invalid media id.",
					},
				},
				{ status: 400 },
			);
		}) as typeof fetch;

		const { apiFetch } = await import("../../web/src/lib/api");

		await expect(apiFetch("/api/media/movie/nope")).rejects.toThrow(
			"Invalid media id.",
		);
	});
});
