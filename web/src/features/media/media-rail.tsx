import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { MediaCard } from "@/features/media/media-card";
import { RailSkeleton } from "@/features/media/media-skeletons";
import { mediaKey } from "@/features/media/media-utils";
import type { MediaSummary } from "@/features/media/types";

type MediaRailProps = {
	error: Error | null;
	id: string;
	isFavorite: (item: MediaSummary) => boolean;
	isLoading: boolean;
	items: MediaSummary[];
	onToggleFavorite: (item: MediaSummary) => void;
	title: string;
};

export function MediaRail({
	error,
	id,
	isFavorite,
	isLoading,
	items,
	onToggleFavorite,
	title,
}: MediaRailProps) {
	return (
		<section className="scroll-mt-24 space-y-4" id={id}>
			<h2 className="font-heading text-3xl tracking-normal">{title}</h2>
			{error ? (
				<p className="rounded-md border border-red-950 bg-red-950/30 p-4 text-red-200 text-sm">
					{error.message}
				</p>
			) : null}
			{isLoading ? (
				<RailSkeleton />
			) : items.length ? (
				<Carousel
					opts={{
						align: "start",
						containScroll: "trimSnaps",
						slidesToScroll: 1,
					}}
				>
					<CarouselContent>
						{items.map((item) => (
							<CarouselItem
								className="basis-1/2 sm:basis-1/3 lg:basis-1/6"
								key={mediaKey(item)}
							>
								<MediaCard
									isFavorite={isFavorite(item)}
									item={item}
									onToggleFavorite={() => onToggleFavorite(item)}
								/>
							</CarouselItem>
						))}
					</CarouselContent>
					{items.length > 1 ? (
						<>
							<CarouselPrevious className="-left-3 hidden border-white/10 bg-black/70 text-white hover:bg-black/90 md:inline-flex" />
							<CarouselNext className="-right-3 hidden border-white/10 bg-black/70 text-white hover:bg-black/90 md:inline-flex" />
						</>
					) : null}
				</Carousel>
			) : (
				<p className="rounded-md border border-zinc-900 bg-zinc-950 p-4 text-sm text-zinc-400">
					Nothing to show yet.
				</p>
			)}
		</section>
	);
}
