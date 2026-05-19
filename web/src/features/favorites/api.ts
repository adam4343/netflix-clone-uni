import type { Favorite } from "@/features/favorites/types";
import type { MediaSummary, MediaType } from "@/features/media/types";
import { apiFetch } from "@/lib/api";

type FavoritesResponse = {
	items: Favorite[];
};

type FavoriteResponse = {
	item: Favorite | null;
};

export async function getFavorites() {
	const response = await apiFetch<FavoritesResponse>("/api/favorites");

	return response.items;
}

export async function addFavorite(item: MediaSummary) {
	const response = await apiFetch<FavoriteResponse>("/api/favorites", {
		body: JSON.stringify({
			tmdbId: item.id,
			mediaType: item.mediaType,
			title: item.title,
			posterPath: item.posterPath,
			backdropPath: item.backdropPath,
			overview: item.overview,
		}),
		method: "POST",
	});

	return response.item;
}

export async function getFavorite(input: {
	mediaType: MediaType;
	tmdbId: number;
}) {
	const response = await apiFetch<FavoriteResponse>(
		`/api/favorites/${input.mediaType}/${input.tmdbId}`,
	);

	return response.item;
}

export async function removeFavorite(input: {
	mediaType: MediaType;
	tmdbId: number;
}) {
	await apiFetch<void>(`/api/favorites/${input.mediaType}/${input.tmdbId}`, {
		method: "DELETE",
	});
}

export async function toggleFavorite(item: MediaSummary, isFavorite: boolean) {
	if (isFavorite) {
		await removeFavorite({
			mediaType: item.mediaType,
			tmdbId: item.id,
		});
		return null;
	}

	return addFavorite(item);
}
