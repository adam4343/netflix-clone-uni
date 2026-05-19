import type { MediaType } from "@/features/media/types";

export type Favorite = {
	id: string;
	userId: string;
	tmdbId: number;
	mediaType: MediaType;
	title: string;
	posterPath: string | null;
	backdropPath: string | null;
	overview: string | null;
	createdAt: string | Date;
};
