"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRedirectSignedInUser } from "@/features/auth/auth-redirect";
import { authClient } from "@/lib/better-auth";

const loginFormSchema = z.object({
	email: z.string().email("Enter a valid email address."),
	password: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export default function Login() {
	const router = useRouter();
	const { isCheckingSession, isSignedIn } = useRedirectSignedInUser();
	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginFormSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	if (isCheckingSession || isSignedIn) {
		return null;
	}

	async function onSubmit(values: LoginFormValues) {
		form.clearErrors("root");

		const result = await authClient.signIn.email({
			email: values.email,
			password: values.password,
			callbackURL: `${window.location.origin}/browse`,
		});

		if (result.error) {
			form.setError("root", {
				message: result.error.message ?? "Unable to sign in.",
			});
			return;
		}

		router.push("/browse");
		router.refresh();
	}

	return (
		<AuthShell
			subtitle="Use your Streamly account to continue watching."
			title="Sign in"
		>
			<Form {...form}>
				<form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email</FormLabel>
								<FormControl>
									<Input
										autoComplete="email"
										className="h-12 border-zinc-700 bg-zinc-900 text-white"
										placeholder="Email address"
										type="email"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password</FormLabel>
								<FormControl>
									<Input
										autoComplete="current-password"
										className="h-12 border-zinc-700 bg-zinc-900 text-white"
										password
										placeholder="Password"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					{form.formState.errors.root?.message ? (
						<p className="text-red-400 text-sm">
							{form.formState.errors.root.message}
						</p>
					) : null}
					<Button
						className="h-12 w-full bg-red-600 font-semibold text-white hover:bg-red-700"
						disabled={form.formState.isSubmitting}
						type="submit"
					>
						{form.formState.isSubmitting ? "Signing in..." : "Sign In"}
					</Button>
				</form>
			</Form>
			<p className="mt-6 text-sm text-zinc-400">
				New to Streamly?{" "}
				<Link className="text-white hover:underline" href="/register">
					Create an account
				</Link>
			</p>
		</AuthShell>
	);
}
