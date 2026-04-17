"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import Link from "next/link";

import { Clock3, MessageSquareDashed, Search, Sparkles } from "lucide-react";

import { SearchAnswerCard } from "@/components/search-answer-card";
import { useAppState } from "@/components/providers/app-state-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { momentSearch } from "@/lib/momentSearch";
import { type MomentSearchResult, type VideoProject } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";
import { timeToSeconds } from "@/lib/utils";

const suggestedQuestions = [
  "找出最好笑的一段",
  "哪一段最适合发 TikTok？",
  "哪一段情绪变化最明显？",
  "找出最适合做封面的片段",
  "找出最暧昧的一段",
];

export function SearchView({
  initialQuery,
  project,
}: {
  project: VideoProject;
  initialQuery?: string;
}) {
  const { recordSearch, selectMoment, selectVideo, state } = useAppState();
  const [query, setQuery] = useState(initialQuery ?? "");
  const [result, setResult] = useState<MomentSearchResult | null>(() =>
    initialQuery ? momentSearch(project.id, initialQuery) : null,
  );
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    selectVideo(project.id);
  }, [project.id, selectVideo]);

  useEffect(() => {
    if (!initialQuery) {
      return;
    }

    const initialResult = momentSearch(project.id, initialQuery);

    setResult(initialResult);
    recordSearch(project.id, initialQuery);
    trackEvent("search_submitted", { videoId: project.id, query: initialQuery });

    if (initialResult) {
      selectMoment(project.id, initialResult.matchedMomentId);
    }
  }, [initialQuery, project.id, recordSearch, selectMoment]);

  function runSearch(nextQuery: string) {
    const trimmed = nextQuery.trim();

    if (!trimmed) {
      return;
    }

    startTransition(() => {
      const searchResult = momentSearch(project.id, trimmed);
      setResult(searchResult);
      recordSearch(project.id, trimmed);
      trackEvent("search_submitted", { videoId: project.id, query: trimmed });

      if (searchResult) {
        selectMoment(project.id, searchResult.matchedMomentId);
      }
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch(query);
  }

  const matchedMoment = result
    ? project.moments.find((moment) => moment.id === result.matchedMomentId) ?? null
    : null;

  const transcriptContext =
    matchedMoment == null
      ? []
      : project.transcript.filter((segment) => {
          const segmentStart = timeToSeconds(segment.start);
          const segmentEnd = timeToSeconds(segment.end);
          const momentStart = timeToSeconds(matchedMoment.start);
          const momentEnd = timeToSeconds(matchedMoment.end);

          return segmentEnd >= momentStart && segmentStart <= momentEnd;
        });

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
        <Card className="flex h-fit flex-col gap-5 p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">视频问答</p>
            <h1 className="display-font mt-3 text-3xl font-bold text-foreground">视频问答 / 片段检索</h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              输入自然语言问题，系统会从 mock moments 中检索最匹配的片段，并返回时间戳、原因和推荐动作。当前界面以中文为主，但仍支持英文 query。
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <Input onChange={(event) => setQuery(event.target.value)} placeholder="例如：找出最好笑的一段" value={query} />
            <Button className="w-full" type="submit">
              <Search className="size-4" />
              {isPending ? "正在检索..." : "搜索片段"}
            </Button>
          </form>

          <div>
            <p className="mb-3 text-sm font-medium text-foreground">推荐问题</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((suggestion) => (
                <button
                  className="rounded-full border border-border bg-white/75 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/25 hover:text-foreground"
                  key={suggestion}
                  onClick={() => {
                    setQuery(suggestion);
                    runSearch(suggestion);
                  }}
                  type="button"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-muted/45 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
              <Sparkles className="size-4 text-primary" />
              最近搜索
            </div>
            <div className="flex flex-wrap gap-2">
              {(state.searchHistory[project.id] ?? []).length > 0 ? (
                (state.searchHistory[project.id] ?? []).map((history) => (
                  <Badge key={history} variant="muted">
                    {history}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">当前还没有搜索历史。</p>
              )}
            </div>
          </div>

          <Link className={buttonStyles({ variant: "outline" })} href={`/workspace/${project.id}`}>
            返回分析页
          </Link>
        </Card>

        <div className="space-y-6">
          {matchedMoment && result ? (
            <>
              <SearchAnswerCard matchedMoment={matchedMoment} project={project} result={result} />
              <Card className="p-6">
                <div className="mb-5 flex items-center gap-2">
                  <Clock3 className="size-4 text-primary" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Transcript 上下文</p>
                    <h2 className="mt-1 text-xl font-semibold text-foreground">对应 transcript 片段</h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {transcriptContext.map((segment) => (
                    <div className="rounded-[22px] border border-border/80 bg-white/75 p-4" key={segment.id}>
                      <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        <Badge variant="outline">
                          {segment.start} - {segment.end}
                        </Badge>
                        <span>{segment.speaker}</span>
                      </div>
                      <p className="text-sm leading-6 text-muted-foreground">{segment.text}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          ) : (
            <Card className="p-10">
              <div className="flex flex-col items-center text-center">
                <MessageSquareDashed className="size-8 text-primary" />
                <h2 className="display-font mt-5 text-3xl font-bold text-foreground">等待一个自然语言问题</h2>
                <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
                  你可以输入“找出最好笑的一段”或“哪一段最适合发 TikTok？”。MVP 只会从现有 mock moment
                  列表中返回真实存在的时间戳。
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </main>
  );
}
