import type { Favorite } from "@/features/favorites/types";
import type { MediaSummary } from "@/features/media/types";

type MediaLinkItem = MediaSummary | Favorite;

export function getMediaHref(item: MediaLinkItem) {
	const id = "tmdbId" in item ? item.tmdbId : item.id;

	return `/title/${item.mediaType}/${id}`;
}

export function getBackdropUrl(item: {
	backdropPath: string | null;
	backdropUrl?: string | null;
}) {
	if (item.backdropUrl) {
		return item.backdropUrl;
	}

	return item.backdropPath
		? `https://image.tmdb.org/t/p/original${item.backdropPath}`
		: null;
}

export function getPosterUrl(item: {
	posterPath: string | null;
	posterUrl?: string | null;
}) {
	if (item.posterUrl) {
		return item.posterUrl;
	}

	return item.posterPath
		? `https://image.tmdb.org/t/p/w342${item.posterPath}`
		: null;
}

export function mediaKey(item: MediaLinkItem) {
	const id = "tmdbId" in item ? item.tmdbId : item.id;

	return `${item.mediaType}-${id}`;
}
