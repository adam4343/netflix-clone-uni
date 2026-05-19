import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express from "express";

import { env } from "./env";
import { auth } from "./lib/better-auth";
import { favoritesRouter } from "./routes/favorites";
import { mediaRouter } from "./routes/media";

const app = express();
const port = env.PORT;

app.use(
	cors({
		credentials: true,
		origin: env.WEB_URL,
	}),
);

app.all("/api/auth/*path", toNodeHandler(auth));

app.use(express.json());

app.get("/health", (_req, res) => {
	res.json({
		ok: true,
		runtime: "bun",
		service: "server",
		timestamp: new Date().toISOString(),
	});
});

app.use("/api/media", mediaRouter);
app.use("/api/favorites", favoritesRouter);

app.listen(port, () => {
	console.log(`server listening on http://localhost:${port}`);
});
