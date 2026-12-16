"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  /** Season years to show as tabs, oldest first. */
  years: number[];
};

const SiteHeader = ({ years }: SiteHeaderProps) => {
  const pathname = usePathname();

  const tabs = [
    ...years.map((year) => ({ href: `/${year}`, label: String(year) })),
    { href: "/compare", label: "Compare" },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-sb-blue shadow-sb-raised">
      <div className="mx-auto flex min-h-14 w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4">
        <Link
          href="/"
          className="font-display text-lg font-black uppercase italic tracking-wide text-white"
        >
          AFL Bet Leaderboard
        </Link>

        <nav aria-label="Season" className="flex">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center border-b-[3px] px-4 text-sm font-bold uppercase tracking-wide transition-colors",
                  isActive
                    ? "border-sb-yellow text-white"
                    : "border-transparent text-white/80 hover:text-white"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
