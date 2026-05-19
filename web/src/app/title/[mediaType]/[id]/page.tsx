import { notFound } from "next/navigation";

import { TitlePageClient } from "./title-page-client";

type TitlePageProps = {
	params: Promise<{
		mediaType: string;
		id: string;
	}>;
};

export default async function TitlePage({ params }: TitlePageProps) {
	const { id, mediaType } = await params;
	const parsedId = Number(id);

	if (
		(mediaType !== "movie" && mediaType !== "tv") ||
		!Number.isInteger(parsedId) ||
		parsedId <= 0
	) {
		notFound();
	}

	return <TitlePageClient id={parsedId} mediaType={mediaType} />;
}
