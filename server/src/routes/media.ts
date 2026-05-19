import { Router } from "express";
import { z } from "zod";

import { sendRouteError } from "../lib/http";
import {
	getMovieDetails,
	getPopularMovies,
	getPopularSeries,
	getSeriesDetails,
} from "../services/tmdb";

const idParamSchema = z.object({
	id: z.coerce.number().int().positive(),
});

export const mediaRouter = Router();

mediaRouter.get("/popular/movies", async (_req, res) => {
	try {
		res.json({ items: await getPopularMovies() });
	} catch (error) {
		sendRouteError(res, error);
	}
});

mediaRouter.get("/popular/series", async (_req, res) => {
	try {
		res.json({ items: await getPopularSeries() });
	} catch (error) {
		sendRouteError(res, error);
	}
});

mediaRouter.get("/movie/:id", async (req, res) => {
	try {
		const { id } = idParamSchema.parse(req.params);
		res.json({ item: await getMovieDetails(id) });
	} catch (error) {
		sendRouteError(res, error);
	}
});

mediaRouter.get("/series/:id", async (req, res) => {
	try {
		const { id } = idParamSchema.parse(req.params);
		res.json({ item: await getSeriesDetails(id) });
	} catch (error) {
		sendRouteError(res, error);
	}
});
