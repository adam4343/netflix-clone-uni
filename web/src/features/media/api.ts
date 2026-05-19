import { apiFetch } from "@/lib/api";

import type { MediaDetails, MediaSummary } from "./types";

type MediaListResponse = {
	items: MediaSummary[];
};

type MediaDetailsResponse = {
	item: MediaDetails;
};

export async function getPopularMovies() {
	const response = await apiFetch<MediaListResponse>(
		"/api/media/popular/movies",
	);

	return response.items;
}

export async function getPopularSeries() {
	const response = await apiFetch<MediaListResponse>(
		"/api/media/popular/series",
	);

	return response.items;
}

export async function getMediaDetails(type: "movie" | "tv", id: number) {
	const path =
		type === "movie" ? `/api/media/movie/${id}` : `/api/media/series/${id}`;
	const response = await apiFetch<MediaDetailsResponse>(path);

	return response.item;
}
