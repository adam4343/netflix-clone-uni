"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { toast } from "sonner";

import { AppHeader } from "@/components/shared/app-header";
import { Container } from "@/components/shared/container";
import {
	getFavorites,
	removeFavorite,
	toggleFavorite,
} from "@/features/favorites/api";
import { FavoritesRail } from "@/features/favorites/favorites-rail";
import type { Favorite } from "@/features/favorites/types";
import { getPopularMovies, getPopularSeries } from "@/features/media/api";
import { HeroCarousel } from "@/features/media/hero-carousel";
import { MediaRail } from "@/features/media/media-rail";
import { HeaderSkeleton, HeroSkeleton } from "@/features/media/media-skeletons";
import type { MediaSummary } from "@/features/media/types";
import { authClient } from "@/lib/better-auth";

type ToggleFavoriteInput = {
	item: MediaSummary;
	isFavorite: boolean;
};

export default function BrowsePage() {
	const router = useRouter();

	const queryClient = useQueryClient();

	const { data: session, isPending } = authClient.useSession();
	const user = session?.user;
	const isSignedIn = Boolean(user);

	useEffect(() => {
		if (!isPending && !isSignedIn) {
			router.replace("/login");
		}
	}, [isPending, isSignedIn, router]);

	const moviesQuery = useQuery({
		enabled: isSignedIn,
		queryFn: getPopularMovies,
		queryKey: ["media", "popular", "movies"],
	});

	const seriesQuery = useQuery({
		enabled: isSignedIn,
		queryFn: getPopularSeries,
		queryKey: ["media", "popular", "series"],
	});
	const favoritesQuery = useQuery({
		enabled: isSignedIn,
		queryFn: getFavorites,
		queryKey: ["favorites"],
	});

	const featuredItems = useMemo(
		() =>
			[...(moviesQuery.data ?? []), ...(seriesQuery.data ?? [])].slice(0, 10),
		[moviesQuery.data, seriesQuery.data],
	);

	const toggleMutation = useMutation({
		mutationFn: ({ isFavorite, item }: ToggleFavoriteInput) => {
			return toggleFavorite(item, isFavorite);
		},
		onError: (error) => {
			const message =
				error instanceof Error ? error.message : "Could not update favourites.";
			toast.error(message);
		},
		onSuccess: async (_data, { isFavorite, item }) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["favorites"] }),
				queryClient.invalidateQueries({
					queryKey: ["favorite", item.mediaType, item.id],
				}),
			]);
			toast.success(
				isFavorite ? "Removed from favourites." : "Added to favourites.",
			);
		},
	});

	const removeMutation = useMutation({
		mutationFn: removeFavorite,
		onError: (error) => {
			const message =
				error instanceof Error ? error.message : "Could not update favourites.";
			toast.error(message);
		},
		onSuccess: async (_data, input) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["favorites"] }),
				queryClient.invalidateQueries({
					queryKey: ["favorite", input.mediaType, input.tmdbId],
				}),
			]);
			toast.success("Removed from favourites.");
		},
	});

	function isFavorite(item: MediaSummary) {
		return Boolean(
			favoritesQuery.data?.some(
				(favorite) =>
					favorite.mediaType === item.mediaType && favorite.tmdbId === item.id,
			),
		);
	}

	function handleToggleFavorite(item: MediaSummary) {
		toggleMutation.mutate({ isFavorite: isFavorite(item), item });
	}

	function handleRemoveFavorite(item: Favorite) {
		removeMutation.mutate({
			mediaType: item.mediaType,
			tmdbId: item.tmdbId,
		});
	}

	if (isPending || !user) {
		return (
			<main className="min-h-screen bg-black text-white">
				<HeaderSkeleton />
				<HeroSkeleton />
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-black text-white">
			<AppHeader user={user} />

			<HeroCarousel
				isFavorite={isFavorite}
				isLoading={moviesQuery.isLoading && seriesQuery.isLoading}
				items={featuredItems}
				onToggleFavorite={handleToggleFavorite}
			/>

			<Container className="space-y-12 py-12">
				<MediaRail
					error={moviesQuery.error}
					id="popular-movies"
					isFavorite={isFavorite}
					isLoading={moviesQuery.isLoading}
					items={moviesQuery.data ?? []}
					onToggleFavorite={handleToggleFavorite}
					title="Popular movies"
				/>
				<MediaRail
					error={seriesQuery.error}
					id="popular-series"
					isFavorite={isFavorite}
					isLoading={seriesQuery.isLoading}
					items={seriesQuery.data ?? []}
					onToggleFavorite={handleToggleFavorite}
					title="Popular series"
				/>
				<FavoritesRail
					error={favoritesQuery.error}
					isLoading={favoritesQuery.isLoading}
					items={favoritesQuery.data ?? []}
					onRemoveFavorite={handleRemoveFavorite}
				/>
			</Container>
		</main>
	);
}
