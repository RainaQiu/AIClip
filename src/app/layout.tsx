import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";

import { AppStateProvider } from "@/components/providers/app-state-provider";
import { SiteHeader } from "@/components/site-header";
import { AppToaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "VibeClip AI",
  description: "面向创作者的 AI 视频工作流原型。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="surface-grid">
        <AppStateProvider>
          <div className="min-h-screen">
            <SiteHeader />
            {children}
          </div>
          <AppToaster />
        </AppStateProvider>
      </body>
    </html>
  );
}
