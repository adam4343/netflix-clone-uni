export type ErrorCode =
	| "INTERNAL_SERVER_ERROR"
	| "NOT_FOUND"
	| "TMDB_UPSTREAM_ERROR"
	| "UNAUTHORIZED"
	| "VALIDATION_ERROR";

export class AppError extends Error {
	code: ErrorCode;
	status: number;

	constructor({
		code,
		message,
		status,
	}: {
		code: ErrorCode;
		message: string;
		status: number;
	}) {
		super(message);
		this.name = "AppError";
		this.code = code;
		this.status = status;
	}
}
