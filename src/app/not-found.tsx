import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="display-font text-sm uppercase tracking-[0.24em] text-muted-foreground">VibeClip AI</p>
      <h1 className="display-font text-4xl font-bold text-foreground">页面不存在</h1>
      <p className="max-w-xl text-base text-muted-foreground">
        这个原型页面还没有被创建，或者链接中的视频 / 片段 ID 不正确。
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link className={buttonStyles({})} href="/demo">
          返回 Demo 选择页
        </Link>
        <Link className={buttonStyles({ variant: "outline" })} href="/">
          回到首页
        </Link>
      </div>
    </main>
  );
}
