import type * as React from "react";

import { SiteLogo } from "@/components/shared/site-logo";

type AuthShellProps = {
	title: string;
	subtitle: string;
	children: React.ReactNode;
};

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
	return (
		<main className="relative min-h-screen bg-black text-white">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.35),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.45),#000)]" />
			<div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
				<header className="flex h-16 items-center">
					<SiteLogo className="text-5xl" />
				</header>
				<section className="flex flex-1 items-center justify-center py-10">
					<div className="w-full max-w-md rounded-md bg-zinc-950/90 p-8 shadow-2xl">
						<div className="mb-7 space-y-2">
							<h1 className="font-heading text-5xl tracking-normal">{title}</h1>
							<p className="text-sm text-zinc-400">{subtitle}</p>
						</div>
						{children}
					</div>
				</section>
			</div>
		</main>
	);
}
