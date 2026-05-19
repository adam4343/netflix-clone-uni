import type { MediaDetails, MediaSummary } from "./types";

const image = (path: string) => `https://image.tmdb.org/t/p/w780${path}`;
const poster = (path: string) => `https://image.tmdb.org/t/p/w500${path}`;

export const popularMovies: MediaSummary[] = [
	{
		id: 550,
		mediaType: "movie",
		title: "Fight Club",
		overview:
			"An insomniac office worker and a soap maker form an underground club that becomes something much larger.",
		posterPath: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
		backdropPath: "/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
		posterUrl: poster("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"),
		backdropUrl: image("/hZkgoQYus5vegHoetLkCJzb17zJ.jpg"),
		releaseYear: "1999",
		rating: 8.4,
	},
	{
		id: 27205,
		mediaType: "movie",
		title: "Inception",
		overview:
			"A thief who steals corporate secrets through dream-sharing is given a chance to erase his past.",
		posterPath: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
		backdropPath: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
		posterUrl: poster("/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"),
		backdropUrl: image("/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg"),
		releaseYear: "2010",
		rating: 8.4,
	},

	{
		id: 603,
		mediaType: "movie",
		title: "The Matrix",
		overview:
			"A computer hacker discovers reality is a simulation and joins a rebellion.",
		posterPath: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
		backdropPath: "/icmmSD4vTTDKOq2vvdulafOGw93.jpg",
		posterUrl: poster("/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"),
		backdropUrl: image("/icmmSD4vTTDKOq2vvdulafOGw93.jpg"),
		releaseYear: "1999",
		rating: 8.2,
	},
	{
		id: 157336,
		mediaType: "movie",
		title: "Interstellar",
		overview:
			"Explorers travel through a wormhole to find humanity a new home.",
		posterPath: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
		backdropPath: "/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
		posterUrl: poster("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
		backdropUrl: image("/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"),
		releaseYear: "2014",
		rating: 8.5,
	},
	{
		id: 680,
		mediaType: "movie",
		title: "Pulp Fiction",
		overview:
			"Interwoven stories of crime, consequence, and style in Los Angeles.",
		posterPath: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
		backdropPath: "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
		posterUrl: poster("/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"),
		backdropUrl: image("/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg"),
		releaseYear: "1994",
		rating: 8.5,
	},
];

export const popularSeries: MediaSummary[] = [
	{
		id: 1396,
		mediaType: "tv",
		title: "Breaking Bad",
		overview:
			"A chemistry teacher starts manufacturing methamphetamine after a terminal diagnosis.",
		posterPath: "/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
		backdropPath: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
		posterUrl: poster("/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg"),
		backdropUrl: image("/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg"),
		releaseYear: "2008",
		rating: 8.9,
	},
	{
		id: 66732,
		mediaType: "tv",
		title: "Stranger Things",
		overview:
			"Friends uncover supernatural forces and government secrets in a small town.",
		posterPath: "/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
		backdropPath: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
		posterUrl: poster("/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg"),
		backdropUrl: image("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
		releaseYear: "2016",
		rating: 8.6,
	},
	{
		id: 93405,
		mediaType: "tv",
		title: "Squid Game",
		overview:
			"Contestants risk everything in deadly children's games for a massive prize.",
		posterPath: "/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
		backdropPath: "/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg",
		posterUrl: poster("/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg"),
		backdropUrl: image("/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg"),
		releaseYear: "2021",
		rating: 7.8,
	},
	{
		id: 110492,
		mediaType: "tv",
		title: "Peacemaker",
		overview:
			"A reckless antihero pursues peace with a deeply questionable method.",
		posterPath: "/hE3LRZAY84fG19a18pzpkZERjTE.jpg",
		backdropPath: "/ctxm191q5o3axFzQsvNPlbKoSYv.jpg",
		posterUrl: poster("/hE3LRZAY84fG19a18pzpkZERjTE.jpg"),
		backdropUrl: image("/ctxm191q5o3axFzQsvNPlbKoSYv.jpg"),
		releaseYear: "2022",
		rating: 8.3,
	},
	{
		id: 60625,
		mediaType: "tv",
		title: "Rick and Morty",
		overview:
			"A cynical scientist and his anxious grandson tumble through chaotic adventures.",
		posterPath: "/gdIrmf2DdY5mgN6ycVP0XlzKzbE.jpg",
		backdropPath: "/mzzHr6g1yvZ05Mc7hNj3tUdy2bM.jpg",
		posterUrl: poster("/gdIrmf2DdY5mgN6ycVP0XlzKzbE.jpg"),
		backdropUrl: image("/mzzHr6g1yvZ05Mc7hNj3tUdy2bM.jpg"),
		releaseYear: "2013",
		rating: 8.7,
	},
	{
		id: 76479,
		mediaType: "tv",
		title: "The Boys",
		overview:
			"Vigilantes expose corrupt celebrity superheroes controlled by a powerful corporation.",
		posterPath: "/stTEycfG9928HYGEISBFaG1ngjM.jpg",
		backdropPath: "/mGVrXeIjyecj6TKmwPVpHlscEmw.jpg",
		posterUrl: poster("/stTEycfG9928HYGEISBFaG1ngjM.jpg"),
		backdropUrl: image("/mGVrXeIjyecj6TKmwPVpHlscEmw.jpg"),
		releaseYear: "2019",
		rating: 8.4,
	},
];

export const mockDetails: MediaDetails[] = [
	...popularMovies,
	...popularSeries,
].map((item) => ({
	...item,
	genres:
		item.mediaType === "movie" ? ["Drama", "Thriller"] : ["Drama", "Series"],
	runtimeLabel: item.mediaType === "movie" ? "128 min" : "50 min episodes",
	tagline: "Watch the titles people keep talking about.",
	trailer: null,
}));

export function getMockMedia(type: "movie" | "tv", id: number) {
	return mockDetails.find((item) => item.mediaType === type && item.id === id);
}
