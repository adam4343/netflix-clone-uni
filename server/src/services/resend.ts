import { Resend } from "resend";

import { env } from "../env";

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

type SendEmailInput = {
	to: string;
	subject: string;
	html: string;
	text: string;
};

export async function sendEmail({ to, subject, html, text }: SendEmailInput) {
	if (!resend) {
		if (env.NODE_ENV === "production") {
			throw new Error("RESEND_API_KEY is required to send email");
		}

		console.info("[dev email]", { to, subject, text });
		return;
	}

	const { error } = await resend.emails.send({
		from: env.RESEND_FROM_EMAIL,
		to,
		subject,
		html,
		text,
	});

	if (error) {
		if (env.RESEND_FROM_EMAIL.includes("@resend.dev")) {
			throw new Error(
				"This test email setup can only send to the configured Resend account email.",
			);
		}

		throw new Error(error.message);
	}
}

export function verificationEmailTemplate(url: string) {
	return {
		subject: "Verify your Streamly account",
		text: `Confirm your Streamly account by opening this link: ${url}`,
		html: `
			<div style="font-family: Arial, sans-serif; background: #09090b; color: #ffffff; padding: 32px;">
				<div style="max-width: 520px; margin: 0 auto;">
					<h1 style="margin: 0 0 12px; color: #ef4444;">Streamly</h1>
					<p style="font-size: 16px; line-height: 1.5; color: #e4e4e7;">Confirm your email address to finish creating your Streamly account.</p>
					<a href="${url}" style="display: inline-block; margin-top: 20px; background: #e50914; color: #ffffff; padding: 12px 18px; border-radius: 6px; text-decoration: none; font-weight: 700;">Verify email</a>
					<p style="margin-top: 24px; color: #a1a1aa; font-size: 13px;">If you did not create this account, you can ignore this email.</p>
				</div>
			</div>
		`,
	};
}
