import { notFound } from "next/navigation";
import Link from "next/link";

import { getBettingCardData } from "@/lib/stats/cardStats";
import { getRoundProfitData } from "@/lib/stats/roundProfit";
import { getBarGraphData } from "@/lib/stats/barGraph";
import {
  getPreviousSeason,
  getSeason,
  SEASONS,
} from "@/lib/stats/rounds";
import { getSeasonComparison } from "@/lib/stats/seasonComparison";

import LineGraph from "../components/charts/LineGraph";
import BettingCardCarousel from "../components/cards/BettingCardCarousel";
import BarGraph from "../components/charts/BarGraph";
import BarGraphWithLabels from "../components/charts/BarGraphWithLabels";
import SeasonHero from "../components/SeasonHero";
import PaceStrip from "../components/compare/PaceStrip";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEASONS.map((season) => ({ season: String(season.year) }));
}

export default async function SeasonPage(props: PageProps<"/[season]">) {
  const { season: seasonParam } = await props.params;
  const season = getSeason(Number(seasonParam));

  if (!season) {
    notFound();
  }

  const roundProfitData = await getRoundProfitData(season);
  const hasBets = roundProfitData.length > 0;
  const previousSeason = getPreviousSeason(season);

  if (!hasBets) {
    return (
      <main className="flex w-full flex-1 flex-col items-center bg-background">
        <SeasonHero
          eyebrow={`${season.year} AFL Season`}
          title="Betting Leaderboard"
          status="No bets yet"
        />
        <section className="m-6 w-full max-w-xl rounded-sm bg-card p-8 text-center shadow-sb-card">
          <h2 className="text-lg font-bold text-sb-navy-text">
            Nothing recorded for {season.year} yet
          </h2>
          <p className="mt-2 text-sb-grey-text">
            The leaderboard fills in once the first {season.year} bets are
            imported.
          </p>
          {previousSeason && (
            <Link
              href={`/${previousSeason.year}`}
              className="mt-4 inline-block font-medium text-sb-blue-link hover:underline"
            >
              View the {previousSeason.year} season
            </Link>
          )}
        </section>
      </main>
    );
  }

  const [bettingCards, barGraphData, comparison] = await Promise.all([
    getBettingCardData(["Shawry", "JP", "Shaz"], season),
    getBarGraphData(season),
    previousSeason ? getSeasonComparison(season, previousSeason) : null,
  ]);

  const balanceBarGraphData = barGraphData.map((round) => ({
    round: round.round,
    balance: round.balance,
  }));

  const latestRound = roundProfitData[roundProfitData.length - 1].round;

  return (
    <main className="flex w-full flex-1 flex-col items-center bg-background font-sans">
      <SeasonHero
        eyebrow={`${season.year} AFL Season`}
        title="Betting Leaderboard"
        status={`Latest: ${latestRound}`}
      />

      {comparison && (
        <section className="w-full max-w-6xl px-6 pt-8">
          <PaceStrip comparison={comparison} />
        </section>
      )}

      {/* Line Graph Section */}
      <section className="flex w-full min-h-screen items-center justify-center px-6 py-12">
        <LineGraph chartData={roundProfitData} year={season.year} />
      </section>

      {/* Betting Card Section */}
      <section className="flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-12">
        <BettingCardCarousel cards={bettingCards} />
      </section>

      <section className="flex min-h-screen w-full items-center justify-center px-6 py-12">
        <BarGraph chartData={barGraphData} />
      </section>

      <section className="flex min-h-screen w-full items-center justify-center px-6 py-12">
        <BarGraphWithLabels chartData={balanceBarGraphData} />
      </section>
    </main>
  );
}
