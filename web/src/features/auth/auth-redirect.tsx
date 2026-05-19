"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { authClient } from "@/lib/better-auth";

export function useRedirectSignedInUser() {
	const router = useRouter();
	const { data: session, isPending } = authClient.useSession();
	const isSignedIn = Boolean(session?.user);

	useEffect(() => {
		if (!isPending && isSignedIn) {
			router.replace("/browse");
		}
	}, [isPending, isSignedIn, router]);

	return {
		isCheckingSession: isPending,
		isSignedIn,
	};
}
