"use client";

import { HeartIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Favorite } from "@/features/favorites/types";
import { getMediaHref, getPosterUrl } from "@/features/media/media-utils";
import type { MediaSummary } from "@/features/media/types";
import { cn } from "@/lib/utils";

type MediaCardProps = {
	item: MediaSummary | Favorite;
	isFavorite?: boolean;
	onToggleFavorite?: () => void;
};

export function MediaCard({
	isFavorite = false,
	item,
	onToggleFavorite,
}: MediaCardProps) {
	const href = getMediaHref(item);
	const posterUrl = getPosterUrl({ posterPath: item.posterPath });
	const overview = item.overview;

	return (
		<article className="group overflow-hidden rounded-md bg-zinc-950">
			<div className="relative aspect-[2/3] bg-zinc-900">
				<Link aria-label={`View details for ${item.title}`} href={href}>
					{posterUrl ? (
						<Image
							alt={item.title}
							className="object-cover transition-transform duration-300 group-hover:scale-105"
							fill
							sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
							src={posterUrl}
						/>
					) : (
						<span className="flex h-full items-center justify-center px-3 text-center text-sm text-zinc-500">
							{item.title}
						</span>
					)}
				</Link>
				{onToggleFavorite ? (
					<Button
						aria-label={
							isFavorite ? "Remove from favourites" : "Add to favourites"
						}
						className="absolute top-2 right-2 rounded-full bg-black/70 text-white opacity-100 hover:bg-black/90 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100"
						onClick={onToggleFavorite}
						size="icon-sm"
						type="button"
					>
						<HeartIcon
							className={cn(
								"size-4",
								isFavorite ? "fill-current text-red-500" : "",
							)}
						/>
					</Button>
				) : null}
			</div>
			<div className="space-y-1 p-3">
				<Link
					className="line-clamp-1 font-medium text-sm transition-colors hover:text-red-400"
					href={href}
				>
					{item.title}
				</Link>
				{overview ? (
					<p className="line-clamp-2 text-xs text-zinc-500">{overview}</p>
				) : null}
			</div>
		</article>
	);
}
