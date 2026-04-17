import { demoVideos } from "@/data/demoVideos";

export function getVideoProject(videoId: string) {
  return demoVideos.find((video) => video.id === videoId);
}

export function getMoment(videoId: string, momentId: string) {
  return getVideoProject(videoId)?.moments.find((moment) => moment.id === momentId);
}

