"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandMark } from "@/components/brand-mark";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/demo", label: "Demo 项目" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/">
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-2 rounded-full border border-border/70 bg-white/70 p-1 md:flex">
          {navItems.map((item) => (
            <Link
              className={cn(
                "rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground",
                pathname === item.href && "bg-foreground text-white hover:text-white",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className={buttonStyles({ className: "hidden md:inline-flex" })} href="/demo">
          开始 Demo
        </Link>
        <Link className="text-sm font-medium md:hidden" href="/demo">
          开始 Demo
        </Link>
      </div>
    </header>
  );
}
