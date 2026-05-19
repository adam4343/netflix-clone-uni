import { env } from "@/env";

type ApiErrorPayload = {
	error?: {
		code: string;
		message: string;
	};
};

export async function apiFetch<T>(
	path: string,
	options: RequestInit = {},
): Promise<T> {
	const response = await fetch(`${env.NEXT_PUBLIC_SERVER_URL}${path}`, {
		...options,
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			...options.headers,
		},
	});

	if (!response.ok) {
		let message = "Request failed.";

		try {
			const payload = (await response.json()) as ApiErrorPayload;
			message = payload.error?.message ?? message;
		} catch {
			message = response.statusText || message;
		}

		throw new Error(message);
	}

	if (response.status === 204) {
		return undefined as T;
	}

	return response.json() as Promise<T>;
}
