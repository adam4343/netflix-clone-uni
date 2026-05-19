"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLinkIcon, HeartIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

import { AppHeader } from "@/components/shared/app-header";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getFavorite, toggleFavorite } from "@/features/favorites/api";
import { getMediaDetails } from "@/features/media/api";
import {
	DetailsSkeleton,
	HeaderSkeleton,
} from "@/features/media/media-skeletons";
import { getBackdropUrl } from "@/features/media/media-utils";
import type { MediaDetails, MediaType } from "@/features/media/types";
import { authClient } from "@/lib/better-auth";
import { cn } from "@/lib/utils";

type TitlePageClientProps = {
	id: number;
	mediaType: MediaType;
};

export function TitlePageClient({ id, mediaType }: TitlePageClientProps) {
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

	const detailsQuery = useQuery({
		enabled: isSignedIn,
		queryFn: () => getMediaDetails(mediaType, id),
		queryKey: ["media", "details", mediaType, id],
	});

	const favoriteQuery = useQuery({
		enabled: isSignedIn,
		queryFn: () => getFavorite({ mediaType, tmdbId: id }),
		queryKey: ["favorite", mediaType, id],
	});

	const favoriteMutation = useMutation({
		mutationFn: async (item: MediaDetails) => {
			return toggleFavorite(item, Boolean(favoriteQuery.data));
		},
		onError: (error) => {
			const message =
				error instanceof Error ? error.message : "Could not update favourites.";
			toast.error(message);
		},
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["favorites"] }),
				queryClient.invalidateQueries({
					queryKey: ["favorite", mediaType, id],
				}),
			]);
			toast.success(
				favoriteQuery.data
					? "Removed from favourites."
					: "Added to favourites.",
			);
		},
	});

	if (isPending || !user) {
		return <DetailsSkeleton />;
	}

	if (detailsQuery.isLoading) {
		return <DetailsSkeleton />;
	}

	if (detailsQuery.error || !detailsQuery.data) {
		return (
			<main className="min-h-screen bg-black text-white">
				<HeaderSkeleton />
				<Container className="flex min-h-screen items-center justify-center">
					<div className="max-w-lg space-y-4 rounded-md border border-zinc-900 bg-zinc-950 p-6">
						<h1 className="font-heading text-4xl tracking-normal">
							Title unavailable
						</h1>
						<p className="text-sm text-zinc-400">
							We could not load this title right now. Try browsing another movie
							or series.
						</p>
						<Button asChild className="bg-white text-black hover:bg-zinc-200">
							<Link href="/browse">Back to browse</Link>
						</Button>
					</div>
				</Container>
			</main>
		);
	}

	const details = detailsQuery.data;
	const isFavorite = Boolean(favoriteQuery.data);

	function handleToggleFavorite() {
		favoriteMutation.mutate(details);
	}

	return (
		<main className="min-h-screen bg-black text-white">
			<AppHeader user={user} />
			<DetailsHero
				details={details}
				isFavorite={isFavorite}
				onToggleFavorite={handleToggleFavorite}
			/>
			<Container
				className="grid gap-8 py-12 lg:grid-cols-[1.4fr_0.6fr]"
				id="details"
			>
				<section className="space-y-4">
					<h2 className="font-heading text-4xl tracking-normal">Overview</h2>
					<p className="max-w-3xl text-zinc-300 leading-relaxed">
						{details.overview || "No overview is available for this title."}
					</p>
				</section>
				<aside className="space-y-4 rounded-md border border-zinc-900 bg-zinc-950 p-5">
					<DetailRow
						label="Type"
						value={mediaType === "movie" ? "Movie" : "Series"}
					/>
					<DetailRow label="Year" value={details.releaseYear ?? "Unknown"} />
					<DetailRow
						label="Runtime"
						value={details.runtimeLabel ?? "Unknown"}
					/>
					<DetailRow
						label="Rating"
						value={details.rating ? `${details.rating}/10` : "Not rated"}
					/>
					<div className="space-y-2">
						<p className="font-medium text-sm text-zinc-400">Genres</p>
						<div className="flex flex-wrap gap-2">
							{details.genres.length ? (
								details.genres.map((genre) => (
									<Badge
										className="border-zinc-800 bg-zinc-900 text-zinc-200"
										key={genre}
										variant="outline"
									>
										{genre}
									</Badge>
								))
							) : (
								<span className="text-sm text-zinc-300">Unknown</span>
							)}
						</div>
					</div>
					{details.trailer ? (
						<Button
							asChild
							className="w-full bg-zinc-900 text-white hover:bg-zinc-800"
						>
							<a
								href={details.trailer.watchUrl}
								rel="noreferrer"
								target="_blank"
							>
								<ExternalLinkIcon className="size-4" />
								Open trailer
							</a>
						</Button>
					) : null}
				</aside>
			</Container>
		</main>
	);
}

function DetailsHero({
	details,
	isFavorite,
	onToggleFavorite,
}: {
	details: MediaDetails;
	isFavorite: boolean;
	onToggleFavorite: () => void;
}) {
	const backdropUrl = getBackdropUrl(details);

	return (
		<section className="relative min-h-[100svh] overflow-hidden bg-black md:min-h-screen">
			{details.trailer ? (
				<div className="absolute inset-x-0 top-0 h-[76svh] min-h-[430px] overflow-hidden opacity-90 md:inset-0 md:h-auto md:min-h-0 md:opacity-85">
					<iframe
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						allowFullScreen
						className="absolute top-1/2 left-1/2 h-[max(76svh,56.25vw)] min-h-full w-[max(135vh,100vw)] -translate-x-1/2 -translate-y-1/2 border-0 md:h-[max(100vh,56.25vw)] md:w-[max(177.78vh,100vw)]"
						src={`${details.trailer.embedUrl}?autoplay=1&mute=1&controls=0&loop=1&playlist=${details.trailer.key}`}
						title={details.trailer.name}
					/>
				</div>
			) : backdropUrl ? (
				<Image
					alt=""
					className="object-cover object-center"
					fill
					priority
					sizes="100vw"
					src={backdropUrl}
				/>
			) : null}
			<div className="absolute inset-0 bg-black/10" />
			<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.2)_42%,rgba(0,0,0,0.82)_100%)] md:bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.42)_36%,rgba(0,0,0,0.04)_100%)]" />
			<div className="absolute inset-x-0 bottom-0 h-96 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.72)_58%,#000_100%)] md:h-72 md:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.58)_64%,#000_100%)]" />

			<Container className="relative z-10 flex min-h-[100svh] items-end pt-32 pb-10 md:min-h-screen md:pb-20">
				<div className="w-full max-w-3xl space-y-4 md:space-y-5">
					<div className="flex flex-wrap items-center gap-2 text-sm text-zinc-200">
						{details.releaseYear ? <span>{details.releaseYear}</span> : null}
						{details.runtimeLabel ? <span>{details.runtimeLabel}</span> : null}
						{details.rating ? (
							<span className="inline-flex items-center gap-1">
								<StarIcon className="size-4 fill-current text-yellow-400" />
								{details.rating}/10
							</span>
						) : null}
					</div>
					<h1 className="font-heading text-5xl leading-none tracking-normal sm:text-7xl lg:text-8xl">
						{details.title}
					</h1>
					{details.tagline ? (
						<p className="text-lg text-zinc-200 md:text-xl">
							{details.tagline}
						</p>
					) : null}
					<p className="line-clamp-3 max-w-2xl text-base text-zinc-100 leading-relaxed sm:text-lg">
						{details.overview}
					</p>
					<div className="flex flex-wrap items-center gap-3">
						<Button
							aria-label={
								isFavorite ? "Remove from favourites" : "Add to favourites"
							}
							className="h-12 w-full gap-2 bg-white px-7 font-semibold text-black hover:bg-zinc-200 sm:w-auto"
							onClick={onToggleFavorite}
							type="button"
						>
							<HeartIcon
								className={cn(
									"size-5",
									isFavorite ? "fill-current text-red-500" : "",
								)}
							/>
							Add to favourites
						</Button>
					</div>
				</div>
			</Container>
		</section>
	);
}

function DetailRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-start justify-between gap-4 border-zinc-900 border-b pb-3 last:border-0 last:pb-0">
			<span className="font-medium text-sm text-zinc-400">{label}</span>
			<span className="text-right text-sm text-zinc-100">{value}</span>
		</div>
	);
}
