"use client";

import { Eye, EyeOff } from "lucide-react";
import type * as React from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type InputProps = React.ComponentProps<"input"> & {
	password?: boolean;
};

function Input({ className, password, type, disabled, ...props }: InputProps) {
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);
	const isPasswordInput = password || type === "password";
	const inputType = isPasswordInput
		? isPasswordVisible
			? "text"
			: "password"
		: type;

	if (isPasswordInput) {
		const Icon = isPasswordVisible ? EyeOff : Eye;

		return (
			<div className="relative">
				<input
					className={cn(
						"h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 pr-9 text-base outline-none transition-colors file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:disabled:bg-input/80",
						className,
					)}
					data-slot="input"
					disabled={disabled}
					type={inputType}
					{...props}
				/>
				<button
					aria-label={isPasswordVisible ? "Hide password" : "Show password"}
					className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
					disabled={disabled}
					onClick={() => setIsPasswordVisible((visible) => !visible)}
					type="button"
				>
					<Icon aria-hidden="true" className="size-4" />
				</button>
			</div>
		);
	}

	return (
		<input
			className={cn(
				"h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base outline-none transition-colors file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:disabled:bg-input/80",
				className,
			)}
			data-slot="input"
			disabled={disabled}
			type={type}
			{...props}
		/>
	);
}

export { Input };
