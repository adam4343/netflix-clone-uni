"use client";

import { HeartIcon, LogOutIcon, MenuIcon, TvIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/better-auth";

type AppHeaderProps = {
	user: {
		name?: string | null;
		email?: string | null;
	};
};

const navItems = [
	{ href: "/browse#popular-movies", label: "Popular movies" },
	{ href: "/browse#popular-series", label: "Popular series" },
	{ href: "/favorites", label: "Favourite movies" },
];

export function AppHeader({ user }: AppHeaderProps) {
	const router = useRouter();
	const displayName = user.name || "Streamly user";

	async function signOut() {
		await authClient.signOut();
		router.push("/login");
		router.refresh();
	}

	return (
		<header className="fixed top-0 right-0 left-0 z-40 border-white/5 border-b bg-black/80 backdrop-blur-md">
			<Container className="flex h-20 items-center justify-between gap-4">
				<div className="flex min-w-0 items-center gap-8">
					<SiteLogo />
					<nav className="hidden items-center gap-5 text-sm text-zinc-300 md:flex">
						{navItems.map((item) => (
							<Link
								className="transition-colors hover:text-white"
								href={item.href}
								key={item.href}
							>
								{item.label}
							</Link>
						))}
					</nav>
				</div>

				<div className="hidden min-w-0 items-center gap-3 md:flex">
					<div className="min-w-0 text-right">
						<p className="truncate font-medium text-sm">{displayName}</p>
						{user.email ? (
							<p className="truncate text-xs text-zinc-400">{user.email}</p>
						) : null}
					</div>
					<Button
						className="bg-zinc-900 text-white hover:bg-zinc-800"
						onClick={signOut}
						type="button"
					>
						<LogOutIcon className="size-4" />
						Log out
					</Button>
				</div>

				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							aria-label="Open navigation menu"
							className="bg-zinc-900 text-white hover:bg-zinc-800 md:hidden"
							size="icon-lg"
							type="button"
						>
							<MenuIcon className="size-5" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						align="end"
						className="w-64 border-zinc-800 bg-zinc-950 text-white"
					>
						<DropdownMenuLabel className="space-y-1">
							<span className="block text-white">{displayName}</span>
							{user.email ? (
								<span className="block truncate font-normal text-zinc-400">
									{user.email}
								</span>
							) : null}
						</DropdownMenuLabel>
						<DropdownMenuSeparator className="bg-zinc-800" />
						<DropdownMenuItem asChild>
							<Link href="/browse#popular-movies">
								<TvIcon className="size-4" />
								Popular movies
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem asChild>
							<Link href="/browse#popular-series">
								<TvIcon className="size-4" />
								Popular series
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem asChild>
							<Link href="/favorites">
								<HeartIcon className="size-4" />
								Favourite movies
							</Link>
						</DropdownMenuItem>
						<DropdownMenuSeparator className="bg-zinc-800" />
						<DropdownMenuItem
							onSelect={(event) => {
								event.preventDefault();
								void signOut();
							}}
						>
							<LogOutIcon className="size-4" />
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</Container>
		</header>
	);
}
