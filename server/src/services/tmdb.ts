import { z } from "zod";

import { env } from "../env";
import { AppError } from "../lib/errors";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export type MediaType = "movie" | "tv";

export type MediaSummary = {
	id: number;
	mediaType: MediaType;
	title: string;
	overview: string;
	posterPath: string | null;
	backdropPath: string | null;
	posterUrl: string | null;
	backdropUrl: string | null;
	releaseYear: string | null;
	rating: number | null;
};

export type MediaTrailer = {
	key: string;
	name: string;
	site: "YouTube";
	type: string;
	embedUrl: string;
	watchUrl: string;
};

export type MediaDetails = MediaSummary & {
	genres: string[];
	runtimeLabel: string | null;
	tagline: string | null;
	trailer: MediaTrailer | null;
};

const genreSchema = z.object({
	id: z.number(),
	name: z.string(),
});

const movieSummarySchema = z.object({
	id: z.number(),
	title: z.string(),
	overview: z.string().default(""),
	poster_path: z.string().nullable().optional(),
	backdrop_path: z.string().nullable().optional(),
	release_date: z.string().nullable().optional(),
	vote_average: z.number().nullable().optional(),
});

const tvSummarySchema = z.object({
	id: z.number(),
	name: z.string(),
	overview: z.string().default(""),
	poster_path: z.string().nullable().optional(),
	backdrop_path: z.string().nullable().optional(),
	first_air_date: z.string().nullable().optional(),
	vote_average: z.number().nullable().optional(),
});

const popularMoviesSchema = z.object({
	results: z.array(movieSummarySchema),
});

const popularSeriesSchema = z.object({
	results: z.array(tvSummarySchema),
});

const videoSchema = z.object({
	key: z.string(),
	name: z.string(),
	official: z.boolean().default(false),
	site: z.string(),
	type: z.string(),
});

const videosSchema = z.object({
	results: z.array(videoSchema).default([]),
});

const movieDetailsSchema = movieSummarySchema.extend({
	genres: z.array(genreSchema).default([]),
	runtime: z.number().nullable().optional(),
	tagline: z.string().nullable().optional(),
	videos: videosSchema.optional(),
});

const seriesDetailsSchema = tvSummarySchema.extend({
	genres: z.array(genreSchema).default([]),
	episode_run_time: z.array(z.number()).default([]),
	tagline: z.string().nullable().optional(),
	videos: videosSchema.optional(),
});

function imageUrl(path: string | null | undefined, size: "w500" | "w780") {
	return path ? `${TMDB_IMAGE_BASE_URL}/${size}${path}` : null;
}

function yearFromDate(date: string | null | undefined) {
	return date ? date.slice(0, 4) : null;
}

async function tmdbGet(path: string, searchParams = new URLSearchParams()) {
	const url = new URL(`${TMDB_BASE_URL}${path}`);
	const params = new URLSearchParams(searchParams);
	const headers: Record<string, string> = {
		accept: "application/json",
	};

	if (env.TMDB_READ_ACCESS_TOKEN) {
		headers.Authorization = `Bearer ${env.TMDB_READ_ACCESS_TOKEN}`;
	} else if (env.TMDB_API_KEY) {
		params.set("api_key", env.TMDB_API_KEY);
	} else {
		throw new AppError({
			code: "INTERNAL_SERVER_ERROR",
			message: "TMDB credentials are not configured.",
			status: 500,
		});
	}

	url.search = params.toString();

	const response = await fetch(url, {
		headers,
	});

	if (response.status === 404) {
		throw new AppError({
			code: "NOT_FOUND",
			message: "TMDB title was not found.",
			status: 404,
		});
	}

	if (!response.ok) {
		throw new AppError({
			code: "TMDB_UPSTREAM_ERROR",
			message: "TMDB request failed.",
			status: 502,
		});
	}

	return response.json() as Promise<unknown>;
}

function normalizeMovie(
	movie: z.infer<typeof movieSummarySchema>,
): MediaSummary {
	return {
		id: movie.id,
		mediaType: "movie",
		title: movie.title,
		overview: movie.overview,
		posterPath: movie.poster_path ?? null,
		backdropPath: movie.backdrop_path ?? null,
		posterUrl: imageUrl(movie.poster_path, "w500"),
		backdropUrl: imageUrl(movie.backdrop_path, "w780"),
		releaseYear: yearFromDate(movie.release_date),
		rating:
			typeof movie.vote_average === "number"
				? Number(movie.vote_average.toFixed(1))
				: null,
	};
}

function normalizeSeries(
	series: z.infer<typeof tvSummarySchema>,
): MediaSummary {
	return {
		id: series.id,
		mediaType: "tv",
		title: series.name,
		overview: series.overview,
		posterPath: series.poster_path ?? null,
		backdropPath: series.backdrop_path ?? null,
		posterUrl: imageUrl(series.poster_path, "w500"),
		backdropUrl: imageUrl(series.backdrop_path, "w780"),
		releaseYear: yearFromDate(series.first_air_date),
		rating:
			typeof series.vote_average === "number"
				? Number(series.vote_average.toFixed(1))
				: null,
	};
}

function normalizeTrailer(
	videos: z.infer<typeof videoSchema>[],
): MediaTrailer | null {
	const youtubeVideos = videos.filter((video) => video.site === "YouTube");
	const selected =
		youtubeVideos.find((video) => video.official && video.type === "Trailer") ??
		youtubeVideos.find((video) => video.type === "Trailer") ??
		youtubeVideos.find((video) => video.type === "Teaser");

	if (!selected) {
		return null;
	}

	return {
		key: selected.key,
		name: selected.name,
		site: "YouTube",
		type: selected.type,
		embedUrl: `https://www.youtube.com/embed/${selected.key}`,
		watchUrl: `https://www.youtube.com/watch?v=${selected.key}`,
	};
}

export async function getPopularMovies() {
	const data = popularMoviesSchema.parse(
		await tmdbGet(
			"/movie/popular",
			new URLSearchParams({ language: "en-US", page: "1" }),
		),
	);

	return data.results.slice(0, 10).map(normalizeMovie);
}

export async function getPopularSeries() {
	const data = popularSeriesSchema.parse(
		await tmdbGet(
			"/tv/popular",
			new URLSearchParams({ language: "en-US", page: "1" }),
		),
	);

	return data.results.slice(0, 10).map(normalizeSeries);
}

export async function getMovieDetails(id: number): Promise<MediaDetails> {
	const data = movieDetailsSchema.parse(
		await tmdbGet(
			`/movie/${id}`,
			new URLSearchParams({
				append_to_response: "videos",
				language: "en-US",
			}),
		),
	);
	const summary = normalizeMovie(data);

	return {
		...summary,
		genres: data.genres.map((genre) => genre.name),
		runtimeLabel: data.runtime ? `${data.runtime} min` : null,
		tagline: data.tagline || null,
		trailer: normalizeTrailer(data.videos?.results ?? []),
	};
}

export async function getSeriesDetails(id: number): Promise<MediaDetails> {
	const data = seriesDetailsSchema.parse(
		await tmdbGet(
			`/tv/${id}`,
			new URLSearchParams({
				append_to_response: "videos",
				language: "en-US",
			}),
		),
	);
	const summary = normalizeSeries(data);
	const runtime = data.episode_run_time.at(0);

	return {
		...summary,
		genres: data.genres.map((genre) => genre.name),
		runtimeLabel: runtime ? `${runtime} min episodes` : null,
		tagline: data.tagline || null,
		trailer: normalizeTrailer(data.videos?.results ?? []),
	};
}
