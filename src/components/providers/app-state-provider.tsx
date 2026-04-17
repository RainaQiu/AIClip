"use client";

import { type ReactNode, createContext, useCallback, useContext, useMemo, useState } from "react";

import { type Platform } from "@/lib/types";

type AppState = {
  selectedVideoId?: string;
  selectedMoments: Record<string, string>;
  selectedPlatforms: Record<string, Platform>;
  searchHistory: Record<string, string[]>;
  workflowCompleted: Record<string, boolean>;
};

type AppStateContextValue = {
  state: AppState;
  selectVideo: (videoId: string) => void;
  selectMoment: (videoId: string, momentId: string) => void;
  setPlatform: (momentId: string, platform: Platform) => void;
  recordSearch: (videoId: string, query: string) => void;
  markWorkflowComplete: (videoId: string) => void;
  resetWorkflow: (videoId: string) => void;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

const initialState: AppState = {
  selectedVideoId: undefined,
  selectedMoments: {},
  selectedPlatforms: {},
  searchHistory: {},
  workflowCompleted: {},
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const selectVideo = useCallback((videoId: string) => {
    setState((current) => ({
      ...current,
      selectedVideoId: videoId,
    }));
  }, []);

  const selectMoment = useCallback((videoId: string, momentId: string) => {
    setState((current) => ({
      ...current,
      selectedMoments: {
        ...current.selectedMoments,
        [videoId]: momentId,
      },
    }));
  }, []);

  const setPlatform = useCallback((momentId: string, platform: Platform) => {
    setState((current) => ({
      ...current,
      selectedPlatforms: {
        ...current.selectedPlatforms,
        [momentId]: platform,
      },
    }));
  }, []);

  const recordSearch = useCallback((videoId: string, query: string) => {
    const trimmed = query.trim();

    if (!trimmed) {
      return;
    }

    setState((current) => ({
      ...current,
      searchHistory: {
        ...current.searchHistory,
        [videoId]: [trimmed, ...(current.searchHistory[videoId] ?? []).filter((item) => item !== trimmed)].slice(
          0,
          6,
        ),
      },
    }));
  }, []);

  const markWorkflowComplete = useCallback((videoId: string) => {
    setState((current) => ({
      ...current,
      workflowCompleted: {
        ...current.workflowCompleted,
        [videoId]: true,
      },
    }));
  }, []);

  const resetWorkflow = useCallback((videoId: string) => {
    setState((current) => ({
      ...current,
      workflowCompleted: {
        ...current.workflowCompleted,
        [videoId]: false,
      },
    }));
  }, []);

  const value = useMemo(
    () => ({
      state,
      selectVideo,
      selectMoment,
      setPlatform,
      recordSearch,
      markWorkflowComplete,
      resetWorkflow,
    }),
    [markWorkflowComplete, recordSearch, resetWorkflow, selectMoment, selectVideo, setPlatform, state],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }

  return context;
}
