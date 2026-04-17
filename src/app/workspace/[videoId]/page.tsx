import { notFound } from "next/navigation";

import { WorkspaceView } from "@/components/workspace-view";
import { getVideoProject } from "@/lib/videoProjects";

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const { videoId } = await params;
  const project = getVideoProject(videoId);

  if (!project) {
    notFound();
  }

  return <WorkspaceView project={project} />;
}

