import { notFound } from "next/navigation";

import { SearchView } from "@/components/search-view";
import { getVideoProject } from "@/lib/videoProjects";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ videoId: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { videoId } = await params;
  const { q } = await searchParams;
  const project = getVideoProject(videoId);

  if (!project) {
    notFound();
  }

  return <SearchView initialQuery={q} project={project} />;
}

