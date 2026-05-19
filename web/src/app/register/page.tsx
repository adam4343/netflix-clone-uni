"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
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

const registerFormSchema = z.object({
	name: z.string().min(2, "Name must be at least 2 characters."),
	email: z.string().email("Enter a valid email address."),
	password: z.string().min(8, "Password must be at least 8 characters."),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export default function Register() {
	const router = useRouter();
	const { isCheckingSession, isSignedIn } = useRedirectSignedInUser();
	const [confirmationEmail, setConfirmationEmail] = useState<string | null>(
		null,
	);
	const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
	const form = useForm<RegisterFormValues>({
		resolver: zodResolver(registerFormSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
		},
	});

	if (isCheckingSession || isSignedIn) {
		return null;
	}

	function handleConfirmationOpenChange(open: boolean) {
		setIsConfirmationOpen(open);

		if (!open) {
			setConfirmationEmail(null);
			form.reset({
				name: "",
				email: "",
				password: "",
			});
		}
	}

	async function onSubmit(values: RegisterFormValues) {
		form.clearErrors("root");

		const result = await authClient.signUp.email({
			name: values.name,
			email: values.email,
			password: values.password,
			callbackURL: `${window.location.origin}/browse`,
		});

		if (result.error) {
			const message = result.error.message ?? "Unable to create account.";
			form.setError("root", {
				message,
			});
			toast.error(message);
			return;
		}

		if (result.data?.token) {
			router.push("/browse");
			router.refresh();
			return;
		}

		setConfirmationEmail(values.email);
		setIsConfirmationOpen(true);
		toast.success("Confirmation email sent.");
	}

	return (
		<AuthShell
			subtitle="Create your account and start setting up your profile."
			title="Create account"
		>
			<Form {...form}>
				<form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Name</FormLabel>
								<FormControl>
									<Input
										autoComplete="name"
										className="h-12 border-zinc-700 bg-zinc-900 text-white"
										placeholder="Full name"
										type="text"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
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
										autoComplete="new-password"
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
						{form.formState.isSubmitting ? "Creating..." : "Register"}
					</Button>
				</form>
			</Form>
			<p className="mt-6 text-sm text-zinc-400">
				Already have an account?{" "}
				<Link className="text-white hover:underline" href="/login">
					Sign in
				</Link>
			</p>
			<Dialog
				onOpenChange={handleConfirmationOpenChange}
				open={isConfirmationOpen}
			>
				<DialogContent className="border border-zinc-800 bg-zinc-950 text-white">
					<DialogHeader>
						<DialogTitle className="text-2xl">
							Confirmation email sent
						</DialogTitle>
						<DialogDescription className="text-zinc-400">
							Open the verification email sent to{" "}
							<span className="font-medium text-white">
								{confirmationEmail}
							</span>
							, then use sign in to continue to Streamly.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							className="bg-red-600 text-white hover:bg-red-700"
							onClick={() => handleConfirmationOpenChange(false)}
							type="button"
						>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</AuthShell>
	);
}
