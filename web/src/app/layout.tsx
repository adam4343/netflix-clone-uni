import "~/styles/globals.css";

import type { Metadata } from "next";
import { Bebas_Neue, Geist } from "next/font/google";

import { QueryProvider } from "@/components/shared/query-provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
	title: "Streamly",
	description: "A modern streaming homepage and dashboard experience.",
	icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

const bebasNeue = Bebas_Neue({
	subsets: ["latin"],
	weight: "400",
	variable: "--font-bebas-neue",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${geist.variable} ${bebasNeue.variable} dark`} lang="en">
			<body>
				<QueryProvider>
					{children}
					<Toaster richColors />
				</QueryProvider>
			</body>
		</html>
	);
}
