import { fromNodeHeaders } from "better-auth/node";
import type { Request, Response } from "express";
import { ZodError } from "zod";

import { auth } from "./better-auth";
import { AppError } from "./errors";

export async function getRequiredSession(req: Request, res: Response) {
	const session = await auth.api.getSession({
		headers: fromNodeHeaders(req.headers),
	});

	if (!session) {
		res.status(401).json({
			error: {
				code: "UNAUTHORIZED",
				message: "You must be signed in to use this endpoint.",
			},
		});
		return null;
	}

	return session;
}

export function sendRouteError(res: Response, error: unknown) {
	if (error instanceof ZodError) {
		return res.status(400).json({
			error: {
				code: "VALIDATION_ERROR",
				message: error.issues.at(0)?.message ?? "Invalid request.",
			},
		});
	}

	if (error instanceof AppError) {
		return res.status(error.status).json({
			error: {
				code: error.code,
				message: error.message,
			},
		});
	}

	const message = error instanceof Error ? error.message : "Unexpected error.";

	return res.status(500).json({
		error: {
			code: "INTERNAL_SERVER_ERROR",
			message,
		},
	});
}
