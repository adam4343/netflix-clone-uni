"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { MediaActions } from "@/features/media/media-actions";
import { HeroSkeleton } from "@/features/media/media-skeletons";
import {
	getBackdropUrl,
	getMediaHref,
	getPosterUrl,
	mediaKey,
} from "@/features/media/media-utils";
import type { MediaSummary } from "@/features/media/types";

type HeroCarouselProps = {
	isFavorite: (item: MediaSummary) => boolean;
	isLoading: boolean;
	items: MediaSummary[];
	onToggleFavorite: (item: MediaSummary) => void;
};

export function HeroCarousel({
	isFavorite,
	isLoading,
	items,
	onToggleFavorite,
}: HeroCarouselProps) {
	const [api, setApi] = useState<CarouselApi>();
	const [selectedIndex, setSelectedIndex] = useState(0);

	useEffect(() => {
		if (selectedIndex >= items.length) {
			setSelectedIndex(0);
		}
	}, [items.length, selectedIndex]);

	useEffect(() => {
		if (!api) {
			return;
		}

		function updateSelectedIndex() {
			setSelectedIndex(api?.selectedScrollSnap() ?? 0);
		}

		updateSelectedIndex();
		api.on("select", updateSelectedIndex);
		api.on("reInit", updateSelectedIndex);

		return () => {
			api.off("select", updateSelectedIndex);
			api.off("reInit", updateSelectedIndex);
		};
	}, [api]);

	useEffect(() => {
		if (!api || items.length <= 1) {
			return;
		}

		const interval = window.setInterval(() => {
			api.scrollNext();
		}, 7000);

		return () => window.clearInterval(interval);
	}, [api, items.length]);

	if (isLoading) {
		return <HeroSkeleton />;
	}

	if (!items.length) {
		return (
			<section className="relative flex min-h-screen items-center bg-black">
				<Container className="space-y-4 pt-24">
					<h1 className="font-heading text-5xl tracking-normal sm:text-6xl">
						Browse Streamly
					</h1>
					<p className="max-w-lg text-zinc-400">
						No featured titles are available yet.
					</p>
				</Container>
			</section>
		);
	}

	const selected = items[selectedIndex] ?? items[0];

	if (!selected) {
		return null;
	}

	function selectItem(index: number) {
		const nextIndex = (index + items.length) % items.length;
		setSelectedIndex(nextIndex);
		api?.scrollTo(nextIndex);
	}

	return (
		<section className="relative min-h-screen overflow-hidden bg-black">
			<HeroSlide
				isFavorite={isFavorite(selected)}
				item={selected}
				onToggleFavorite={() => onToggleFavorite(selected)}
			/>

			<Container className="absolute inset-x-0 bottom-5 z-10 space-y-3 sm:bottom-8 sm:space-y-4">
				<h2 className="font-heading text-2xl tracking-normal sm:text-3xl">
					Streamly Trending
				</h2>

				<Carousel
					className="relative"
					opts={{ align: "start", loop: items.length > 1 }}
					setApi={setApi}
				>
					<CarouselContent>
						{items.map((item, index) => (
							<CarouselItem
								className="basis-24 sm:basis-32 md:basis-36 lg:basis-40"
								key={mediaKey(item)}
							>
								<HeroPosterButton
									isActive={index === selectedIndex}
									item={item}
									onSelect={() => selectItem(index)}
								/>
							</CarouselItem>
						))}
					</CarouselContent>
					{items.length > 1 ? (
						<>
							<Button
								aria-label="Previous featured title"
								className="absolute top-1/2 -left-3 z-10 hidden size-8 -translate-y-1/2 rounded-full border border-white/10 bg-black/65 text-white hover:bg-black/80 sm:inline-flex"
								onClick={() => selectItem(selectedIndex - 1)}
								type="button"
								variant="outline"
							>
								<ChevronLeftIcon />
							</Button>
							<Button
								aria-label="Next featured title"
								className="absolute top-1/2 -right-3 z-10 hidden size-8 -translate-y-1/2 rounded-full border border-white/10 bg-black/65 text-white hover:bg-black/80 sm:inline-flex"
								onClick={() => selectItem(selectedIndex + 1)}
								type="button"
								variant="outline"
							>
								<ChevronRightIcon />
							</Button>
						</>
					) : null}
				</Carousel>
			</Container>
		</section>
	);
}

function HeroSlide({
	isFavorite,
	item,
	onToggleFavorite,
}: {
	isFavorite: boolean;
	item: MediaSummary;
	onToggleFavorite: () => void;
}) {
	const heroImage = getBackdropUrl(item);

	return (
		<>
			{heroImage ? (
				<Image
					alt=""
					className="object-cover object-center"
					fill
					priority
					sizes="100vw"
					src={heroImage}
				/>
			) : null}
			<div className="absolute inset-0 bg-black/35" />
			<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.74)_26%,rgba(0,0,0,0.22)_58%,rgba(0,0,0,0.1)_100%)]" />
			<div className="absolute inset-x-0 bottom-0 h-80 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.9)_62%,#000_100%)]" />

			<Container className="relative z-10 flex min-h-screen flex-col justify-end pt-28 pb-[21rem] sm:pt-32 sm:pb-80">
				<div className="max-w-2xl space-y-5">
					<p className="font-semibold text-red-500 text-sm uppercase tracking-normal">
						Streamly Featured
					</p>
					<h1 className="font-heading text-5xl leading-none tracking-normal sm:text-7xl lg:text-8xl">
						{item.title}
					</h1>
					<p className="line-clamp-3 max-w-xl text-base text-zinc-100 leading-relaxed sm:text-lg">
						{item.overview}
					</p>
					<MediaActions
						detailsHref={getMediaHref(item)}
						isFavorite={isFavorite}
						item={item}
						onToggleFavorite={onToggleFavorite}
					/>
				</div>
			</Container>
		</>
	);
}

function HeroPosterButton({
	isActive,
	item,
	onSelect,
}: {
	isActive: boolean;
	item: MediaSummary;
	onSelect: () => void;
}) {
	const posterUrl = getPosterUrl(item);

	return (
		<button
			aria-label={`Feature ${item.title}`}
			className="group relative block aspect-[2/3] w-full overflow-hidden rounded-md bg-zinc-900 text-left ring-2 ring-transparent transition-transform hover:scale-[1.03] data-active:ring-white"
			data-active={isActive ? true : undefined}
			onClick={onSelect}
			type="button"
		>
			{posterUrl ? (
				<Image
					alt={item.title}
					className="object-cover"
					fill
					sizes="(min-width: 1024px) 160px, (min-width: 640px) 128px, 96px"
					src={posterUrl}
				/>
			) : (
				<span className="flex h-full items-center justify-center p-3 text-center text-sm text-zinc-400">
					{item.title}
				</span>
			)}
			<span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 font-medium text-xs opacity-0 transition-opacity group-hover:opacity-100">
				{item.title}
			</span>
		</button>
	);
}
