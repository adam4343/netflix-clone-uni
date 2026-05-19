import { afterEach, beforeAll, describe, expect, mock, test } from "bun:test";

const originalFetch = globalThis.fetch;

beforeAll(() => {
	process.env.BETTER_AUTH_SECRET = "test-secret";
	process.env.TMDB_READ_ACCESS_TOKEN = "test-token";
});

afterEach(() => {
	globalThis.fetch = originalFetch;
	mock.restore();
});

describe("tmdb service", () => {
	test("returns normalized popular movies", async () => {
		const fetchMock = mock(async () => {
			return Response.json({
				results: [
					{
						id: 11,
						title: "Movie One",
						overview: "A movie.",
						poster_path: "/poster.jpg",
						backdrop_path: "/backdrop.jpg",
						release_date: "2026-02-03",
						vote_average: 7.84,
					},
				],
			});
		});
		globalThis.fetch = fetchMock as typeof fetch;

		const { getPopularMovies } = await import("../src/services/tmdb");
		const items = await getPopularMovies();

		expect(fetchMock).toHaveBeenCalledWith(
			expect.any(URL),
			expect.objectContaining({
				headers: expect.objectContaining({
					Authorization: "Bearer test-token",
				}),
			}),
		);
		expect(items).toEqual([
			{
				id: 11,
				mediaType: "movie",
				title: "Movie One",
				overview: "A movie.",
				posterPath: "/poster.jpg",
				backdropPath: "/backdrop.jpg",
				posterUrl: "https://image.tmdb.org/t/p/w500/poster.jpg",
				backdropUrl: "https://image.tmdb.org/t/p/w780/backdrop.jpg",
				releaseYear: "2026",
				rating: 7.8,
			},
		]);
	});

	test("returns normalized popular series", async () => {
		globalThis.fetch = mock(async () => {
			return Response.json({
				results: [
					{
						id: 22,
						name: "Series One",
						overview: "A series.",
						poster_path: null,
						backdrop_path: "/series-backdrop.jpg",
						first_air_date: "2025-11-18",
						vote_average: 8.25,
					},
				],
			});
		}) as typeof fetch;

		const { getPopularSeries } = await import("../src/services/tmdb");
		const items = await getPopularSeries();

		expect(items).toEqual([
			{
				id: 22,
				mediaType: "tv",
				title: "Series One",
				overview: "A series.",
				posterPath: null,
				backdropPath: "/series-backdrop.jpg",
				posterUrl: null,
				backdropUrl: "https://image.tmdb.org/t/p/w780/series-backdrop.jpg",
				releaseYear: "2025",
				rating: 8.3,
			},
		]);
	});

	test("returns movie details with genres, runtime, trailer, and images", async () => {
		globalThis.fetch = mock(async () => {
			return Response.json({
				id: 33,
				title: "Detail Movie",
				overview: "Movie details.",
				poster_path: "/detail-poster.jpg",
				backdrop_path: "/detail-backdrop.jpg",
				release_date: "2024-07-12",
				vote_average: 6.91,
				genres: [{ id: 1, name: "Drama" }],
				runtime: 124,
				tagline: "The tagline",
				videos: {
					results: [
						{
							key: "abc123",
							name: "Official Trailer",
							official: true,
							site: "YouTube",
							type: "Trailer",
						},
					],
				},
			});
		}) as typeof fetch;

		const { getMovieDetails } = await import("../src/services/tmdb");
		const item = await getMovieDetails(33);

		expect(item).toMatchObject({
			id: 33,
			mediaType: "movie",
			title: "Detail Movie",
			genres: ["Drama"],
			runtimeLabel: "124 min",
			tagline: "The tagline",
			posterUrl: "https://image.tmdb.org/t/p/w500/detail-poster.jpg",
			backdropUrl: "https://image.tmdb.org/t/p/w780/detail-backdrop.jpg",
			trailer: {
				key: "abc123",
				site: "YouTube",
				embedUrl: "https://www.youtube.com/embed/abc123",
				watchUrl: "https://www.youtube.com/watch?v=abc123",
			},
		});
	});

	test("returns series details with episode runtime label", async () => {
		globalThis.fetch = mock(async () => {
			return Response.json({
				id: 44,
				name: "Detail Series",
				overview: "Series details.",
				poster_path: null,
				backdrop_path: null,
				first_air_date: "2023-09-01",
				vote_average: 7,
				genres: [{ id: 2, name: "Sci-Fi" }],
				episode_run_time: [48],
				tagline: "",
				videos: { results: [] },
			});
		}) as typeof fetch;

		const { getSeriesDetails } = await import("../src/services/tmdb");
		const item = await getSeriesDetails(44);

		expect(item).toMatchObject({
			id: 44,
			mediaType: "tv",
			title: "Detail Series",
			genres: ["Sci-Fi"],
			runtimeLabel: "48 min episodes",
			tagline: null,
			trailer: null,
		});
	});

	test("maps TMDB 404 responses to app not found errors", async () => {
		globalThis.fetch = mock(async () => {
			return new Response(null, { status: 404 });
		}) as typeof fetch;

		const { getMovieDetails } = await import("../src/services/tmdb");

		await expect(getMovieDetails(404)).rejects.toMatchObject({
			code: "NOT_FOUND",
			status: 404,
		});
	});
});
