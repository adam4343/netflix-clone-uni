import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function SiteLogo({ className }: { className?: string }) {
	return (
		<Link
			aria-label="Streamly home"
			className={cn("inline-flex items-center", className)}
			href="/"
		>
			<Image
				alt="Netflix"
				className="h-auto w-[148px]"
				height={1038}
				priority
				src="/netflix-logo.png"
				width={3840}
			/>
		</Link>
	);
}
