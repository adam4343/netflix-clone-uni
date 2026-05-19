export type MediaType = "movie" | "tv";

export type MediaSummary = {
	id: number;
	mediaType: MediaType;
	title: string;
	overview: string;
	posterPath: string | null;
	backdropPath: string | null;
	posterUrl: string | null;
	backdropUrl: string | null;
	releaseYear: string | null;
	rating: number | null;
};

export type MediaTrailer = {
	key: string;
	name: string;
	site: "YouTube";
	type: string;
	embedUrl: string;
	watchUrl: string;
};

export type MediaDetails = MediaSummary & {
	genres: string[];
	runtimeLabel: string | null;
	tagline: string | null;
	trailer: MediaTrailer | null;
};
