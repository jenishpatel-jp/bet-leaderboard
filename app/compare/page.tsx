import { SEASONS } from "@/lib/stats/rounds";
import { getSeasonComparison } from "@/lib/stats/seasonComparison";

import SeasonHero from "../components/SeasonHero";
import SeasonCompareChart from "../components/compare/SeasonCompareChart";
import SnapshotTable from "../components/compare/SnapshotTable";

/**
 * Compares the newest season the leaderboard tracks with the one before it.
 */
export default async function ComparePage() {
  const current = SEASONS[SEASONS.length - 1];
  const previous = SEASONS[SEASONS.length - 2];

  if (!previous) {
    return (
      <main className="flex w-full flex-1 flex-col items-center bg-background">
        <SeasonHero eyebrow="Compare" title="Season on Season" />
        <p className="m-8 text-sb-grey-text">
          Add a second season to compare.
        </p>
      </main>
    );
  }

  const comparison = await getSeasonComparison(current, previous);

  return (
    <main className="flex w-full flex-1 flex-col items-center bg-background font-sans">
      <SeasonHero
        eyebrow={`${current.year} vs ${previous.year}`}
        title="Season on Season"
        status={
          comparison.snapshotRound
            ? `Same round, both years: up to ${comparison.snapshotRound}`
            : `${current.year} hasn't started yet: showing ${previous.year}`
        }
      />

      <div className="flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
        <SeasonCompareChart comparison={comparison} />
        <SnapshotTable comparison={comparison} />
      </div>
    </main>
  );
}
