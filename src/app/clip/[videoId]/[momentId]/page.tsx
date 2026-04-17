import { notFound } from "next/navigation";

import { ClipStudioView } from "@/components/clip-studio-view";
import { getMoment, getVideoProject } from "@/lib/videoProjects";

export default async function ClipPage({
  params,
}: {
  params: Promise<{ videoId: string; momentId: string }>;
}) {
  const { momentId, videoId } = await params;
  const project = getVideoProject(videoId);
  const moment = getMoment(videoId, momentId);

  if (!project || !moment) {
    notFound();
  }

  return <ClipStudioView moment={moment} project={project} />;
}

