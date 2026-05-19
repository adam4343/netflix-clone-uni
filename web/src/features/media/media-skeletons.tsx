import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

const posterKeys = [
	"poster-one",
	"poster-two",
	"poster-three",
	"poster-four",
	"poster-five",
	"poster-six",
];

export function HeaderSkeleton() {
	return (
		<header className="fixed top-0 right-0 left-0 z-40 border-white/5 border-b bg-black/80">
			<Container className="flex h-20 items-center justify-between gap-4">
				<Skeleton className="h-10 w-36 bg-zinc-900" />
				<Skeleton className="h-9 w-32 bg-zinc-900" />
			</Container>
		</header>
	);
}

export function HeroSkeleton() {
	return (
		<section className="relative min-h-screen overflow-hidden bg-black">
			<Skeleton className="absolute inset-0 h-full w-full bg-zinc-900" />
			<Container className="relative z-10 flex min-h-screen flex-col justify-end pb-8">
				<div className="mb-12 w-full max-w-xl space-y-5">
					<Skeleton className="h-16 w-4/5 bg-zinc-800" />
					<Skeleton className="h-6 w-full bg-zinc-800" />
					<Skeleton className="h-6 w-3/4 bg-zinc-800" />
					<div className="flex gap-3">
						<Skeleton className="h-12 w-40 bg-zinc-800" />
						<Skeleton className="size-12 rounded-full bg-zinc-800" />
					</div>
				</div>
				<div className="w-full space-y-4">
					<Skeleton className="h-8 w-48 bg-zinc-800" />
					<div className="flex gap-4 overflow-hidden">
						{posterKeys.map((key) => (
							<Skeleton
								className="aspect-[2/3] w-28 shrink-0 rounded-md bg-zinc-800 sm:w-36 lg:w-44"
								key={key}
							/>
						))}
					</div>
				</div>
			</Container>
		</section>
	);
}

export function RailSkeleton() {
	return (
		<div className="flex gap-4 overflow-hidden">
			{posterKeys.map((key) => (
				<Skeleton
					className="aspect-[2/3] shrink-0 basis-1/2 rounded-md bg-zinc-900 sm:basis-1/3 lg:basis-1/6"
					key={key}
				/>
			))}
		</div>
	);
}

export function DetailsSkeleton() {
	return (
		<main className="min-h-screen bg-black text-white">
			<HeaderSkeleton />
			<HeroSkeleton />
			<Container className="grid gap-8 py-12 lg:grid-cols-[1.4fr_0.6fr]">
				<div className="space-y-4">
					<Skeleton className="h-8 w-48 bg-zinc-900" />
					<Skeleton className="h-5 w-full bg-zinc-900" />
					<Skeleton className="h-5 w-5/6 bg-zinc-900" />
					<Skeleton className="h-5 w-2/3 bg-zinc-900" />
				</div>
				<div className="space-y-3">
					<Skeleton className="h-5 w-full bg-zinc-900" />
					<Skeleton className="h-5 w-4/5 bg-zinc-900" />
					<Skeleton className="h-5 w-3/5 bg-zinc-900" />
				</div>
			</Container>
		</main>
	);
}
