"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

import { AppHeader } from "@/components/shared/app-header";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { getFavorites, removeFavorite } from "@/features/favorites/api";
import type { Favorite } from "@/features/favorites/types";
import { MediaCard } from "@/features/media/media-card";
import { HeaderSkeleton, RailSkeleton } from "@/features/media/media-skeletons";
import { authClient } from "@/lib/better-auth";

export default function FavoritesPage() {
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

	const favoritesQuery = useQuery({
		enabled: isSignedIn,
		queryFn: getFavorites,
		queryKey: ["favorites"],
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

	function removeItem(item: Favorite) {
		removeMutation.mutate({
			mediaType: item.mediaType,
			tmdbId: item.tmdbId,
		});
	}

	if (isPending || !user) {
		return (
			<main className="min-h-screen bg-black text-white">
				<HeaderSkeleton />
				<Container className="space-y-8 pt-32 pb-12">
					<RailSkeleton />
				</Container>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-black text-white">
			<AppHeader user={user} />
			<Container className="space-y-8 pt-32 pb-12">
				<div className="space-y-2">
					<p className="font-semibold text-red-500 text-sm uppercase tracking-normal">
						Streamly saved
					</p>
					<h1 className="font-heading text-5xl tracking-normal sm:text-6xl">
						Favourite movies
					</h1>
					<p className="max-w-2xl text-zinc-400">
						Your saved movies and series are kept here so you can jump back into
						the details page fast.
					</p>
				</div>

				{favoritesQuery.error ? (
					<p className="rounded-md border border-red-950 bg-red-950/30 p-4 text-red-200 text-sm">
						{favoritesQuery.error.message}
					</p>
				) : null}

				{favoritesQuery.isLoading ? (
					<RailSkeleton />
				) : favoritesQuery.data?.length ? (
					<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
						{favoritesQuery.data.map((item) => (
							<MediaCard
								isFavorite
								item={item}
								key={item.id}
								onToggleFavorite={() => removeItem(item)}
							/>
						))}
					</div>
				) : (
					<div className="rounded-md border border-zinc-900 bg-zinc-950 p-6">
						<p className="text-zinc-300">No favourites saved yet.</p>
						<Button
							asChild
							className="mt-4 bg-white text-black hover:bg-zinc-200"
						>
							<Link href="/browse">Browse popular titles</Link>
						</Button>
					</div>
				)}
			</Container>
		</main>
	);
}
