import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express from "express";

import { env } from "./env";
import { auth } from "./lib/better-auth";

const app = express();
const port = env.PORT;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
	res.json({
		ok: true,
		runtime: "bun",
		service: "server",
		timestamp: new Date().toISOString(),
	});
});

app.all("/api/auth/*path", toNodeHandler(auth));

app.listen(port, () => {
	console.log(`server listening on http://localhost:${port}`);
});
