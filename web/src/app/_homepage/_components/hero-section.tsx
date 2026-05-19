import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { Button } from "@/components/ui/button";

export function HeroSection() {
	return (
		<section className="relative min-h-screen overflow-hidden bg-black text-white">
			<Image
				alt=""
				className="object-cover opacity-45"
				fill
				priority
				sizes="100vw"
				src="https://assets.nflxext.com/ffe/siteui/vlv3/76c5a455-c62c-46d4-8653-3924728113e3/web/IT-en-20260504-TRIFECTA-perspective_3c4dc188-70dd-4f71-93e5-0f93af16b897_large.jpg"
			/>
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.74)_58%,rgba(0,0,0,0.92)_100%)]" />
			<div className="absolute inset-0 bg-black/35" />
			<Container className="relative z-10 flex min-h-screen flex-col">
				<header className="flex h-24 items-center">
					<SiteLogo className="text-5xl" />
				</header>
				<div className="flex flex-1 items-center justify-center pb-24">
					<div className="mx-auto w-full max-w-4xl space-y-6 text-center">
						<div className="space-y-4">
							<h1 className="font-heading text-5xl leading-tight tracking-normal sm:text-6xl lg:text-7xl">
								Platform for movies and series
							</h1>
							<p className="font-medium text-xl sm:text-2xl">
								Made by Adam and Alpay
							</p>
							<p className="text-base text-zinc-100 sm:text-lg">
								Student numbers: 12223101 12223103
							</p>
						</div>
						<div className="mx-auto flex w-full max-w-sm flex-col gap-3 sm:max-w-md sm:flex-row sm:justify-center">
							<Button
								asChild
								className="h-12 flex-1 bg-white font-semibold text-black hover:bg-zinc-200"
							>
								<Link href="/login">Sign In</Link>
							</Button>
							<Button
								asChild
								className="h-12 flex-1 bg-red-600 font-semibold text-white hover:bg-red-700"
							>
								<Link href="/register">Register</Link>
							</Button>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
