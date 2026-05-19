"use client";

import { HeartIcon, InfoIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { MediaDetails, MediaSummary } from "@/features/media/types";
import { cn } from "@/lib/utils";

type MediaActionsProps = {
	item: MediaSummary | MediaDetails;
	isFavorite: boolean;
	onToggleFavorite: () => void;
	detailsHref: string;
	className?: string;
};

export function MediaActions({
	className,
	detailsHref,
	isFavorite,
	onToggleFavorite,
}: MediaActionsProps) {
	return (
		<div className={cn("flex flex-wrap items-center gap-3", className)}>
			<Button
				asChild
				className="h-12 gap-2 bg-white px-7 font-semibold text-black hover:bg-zinc-200"
			>
				<Link href={detailsHref}>
					<InfoIcon className="size-5" />
					View Details
				</Link>
			</Button>
			<Button
				aria-label={isFavorite ? "Remove from favourites" : "Add to favourites"}
				className="size-12 rounded-full border border-white/30 bg-zinc-900/80 text-white hover:bg-zinc-800"
				onClick={onToggleFavorite}
				type="button"
			>
				<HeartIcon
					className={cn(
						"size-5",
						isFavorite ? "fill-current text-red-500" : "",
					)}
				/>
			</Button>
		</div>
	);
}
