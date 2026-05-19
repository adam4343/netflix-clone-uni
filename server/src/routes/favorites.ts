import { and, desc, eq } from "drizzle-orm";
import { Router } from "express";
import { z } from "zod";

import { db } from "../db";
import { favorite } from "../db/schema";
import { getRequiredSession, sendRouteError } from "../lib/http";

const mediaTypeSchema = z.enum(["movie", "tv"]);

const createFavoriteSchema = z.object({
	tmdbId: z.number().int().positive(),
	mediaType: mediaTypeSchema,
	title: z.string().min(1).max(255),
	posterPath: z.string().nullable().optional(),
	backdropPath: z.string().nullable().optional(),
	overview: z.string().nullable().optional(),
});

const deleteFavoriteParamsSchema = z.object({
	mediaType: mediaTypeSchema,
	tmdbId: z.coerce.number().int().positive(),
});

const updateFavoriteParamsSchema = z.object({
	id: z.string().min(1),
});

const updateFavoriteSchema = z.object({
	backdropPath: z.string().nullable().optional(),
	overview: z.string().nullable().optional(),
	posterPath: z.string().nullable().optional(),
	title: z.string().min(1).max(255).optional(),
});

export const favoritesRouter = Router();

favoritesRouter.get("/", async (req, res) => {
	try {
		const session = await getRequiredSession(req, res);

		if (!session) {
			return;
		}

		const items = await db
			.select()
			.from(favorite)
			.where(eq(favorite.userId, session.user.id))
			.orderBy(desc(favorite.createdAt));

		res.json({ items });
	} catch (error) {
		sendRouteError(res, error);
	}
});

favoritesRouter.post("/", async (req, res) => {
	try {
		const session = await getRequiredSession(req, res);

		if (!session) {
			return;
		}

		const body = createFavoriteSchema.parse(req.body);
		const id = crypto.randomUUID();

		await db
			.insert(favorite)
			.values({
				id,
				userId: session.user.id,
				tmdbId: body.tmdbId,
				mediaType: body.mediaType,
				title: body.title,
				posterPath: body.posterPath ?? null,
				backdropPath: body.backdropPath ?? null,
				overview: body.overview ?? null,
			})
			.onConflictDoNothing({
				target: [favorite.userId, favorite.tmdbId, favorite.mediaType],
			});

		const [item] = await db
			.select()
			.from(favorite)
			.where(
				and(
					eq(favorite.userId, session.user.id),
					eq(favorite.tmdbId, body.tmdbId),
					eq(favorite.mediaType, body.mediaType),
				),
			);

		res.status(201).json({ item });
	} catch (error) {
		sendRouteError(res, error);
	}
});

favoritesRouter.get("/:mediaType/:tmdbId", async (req, res) => {
	try {
		const session = await getRequiredSession(req, res);

		if (!session) {
			return;
		}

		const params = deleteFavoriteParamsSchema.parse(req.params);
		const [item] = await db
			.select()
			.from(favorite)
			.where(
				and(
					eq(favorite.userId, session.user.id),
					eq(favorite.tmdbId, params.tmdbId),
					eq(favorite.mediaType, params.mediaType),
				),
			);

		res.json({ item: item ?? null });
	} catch (error) {
		sendRouteError(res, error);
	}
});

favoritesRouter.patch("/:id", async (req, res) => {
	try {
		const session = await getRequiredSession(req, res);

		if (!session) {
			return;
		}

		const { id } = updateFavoriteParamsSchema.parse(req.params);
		const body = updateFavoriteSchema.parse(req.body);

		await db
			.update(favorite)
			.set(body)
			.where(and(eq(favorite.id, id), eq(favorite.userId, session.user.id)));

		const [item] = await db
			.select()
			.from(favorite)
			.where(and(eq(favorite.id, id), eq(favorite.userId, session.user.id)));

		if (!item) {
			res.status(404).json({
				error: {
					code: "NOT_FOUND",
					message: "Favorite was not found.",
				},
			});
			return;
		}

		res.json({ item });
	} catch (error) {
		sendRouteError(res, error);
	}
});

favoritesRouter.delete("/:mediaType/:tmdbId", async (req, res) => {
	try {
		const session = await getRequiredSession(req, res);

		if (!session) {
			return;
		}

		const params = deleteFavoriteParamsSchema.parse(req.params);

		await db
			.delete(favorite)
			.where(
				and(
					eq(favorite.userId, session.user.id),
					eq(favorite.tmdbId, params.tmdbId),
					eq(favorite.mediaType, params.mediaType),
				),
			);

		res.status(204).send();
	} catch (error) {
		sendRouteError(res, error);
	}
});
