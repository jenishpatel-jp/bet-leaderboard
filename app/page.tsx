import { getBettingCardData } from '@/lib/stats/cardStats';
import LineGraph from './components/charts/LineGraph';
import { getRoundProfitData } from '@/lib/stats/roundProfit';
import BettingCardCarousel from "./components/cards/BettingCardCarousel";
import BarGraph from "./components/charts/BarGraph";
import { getBarGraphData} from "@/lib/stats/barGraph";
import BarGraphWithLabels from "./components/charts/BarGraphWithLabels";

export default async function Home(  ) {

  const roundProfitData = await getRoundProfitData();

  //console.log(roundProfitData)

  const bettingCards = await getBettingCardData([
    "Shawry",
    "JP",
    "Shaz"
  ]);

  const barGraphData = await getBarGraphData();

  const balanceBarGraphData = barGraphData.map((round) => ({
    round: round.round,
    balance: round.balance,
  }));


  return (
    <div className="flex flex-1 flex-col bg-background font-sans">
      {/* Global header */}
      <header className="sticky top-0 z-30 flex h-14 w-full items-center bg-sb-blue px-4 shadow-sb-raised">
        <span className="font-display text-lg font-black uppercase italic tracking-wide text-white">
          AFL Bet Leaderboard
        </span>
      </header>

      <main className="flex w-full flex-1 flex-col items-center">

        {/* Hero */}
        <section className="w-full bg-(image:--sb-grad-header) px-6 py-10 text-center">
          <p className="font-display text-sm font-black uppercase italic tracking-wider text-sb-yellow">
            2026 AFL Season
          </p>
          <h1 className="font-display text-4xl font-black uppercase italic text-white md:text-5xl">
            Betting Leaderboard
          </h1>
        </section>

        {/* Line Graph Section */}
        <section className="flex w-full min-h-screen items-center justify-center px-6 py-12">
          <LineGraph chartData={roundProfitData} />
        </section>
        
        {/* Betting Card Section */}
        <section className="flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-12">
          <BettingCardCarousel cards={bettingCards} />
        </section>

        <section className="flex min-h-screen w-full items-center justify-center px-6 py-12">
          <BarGraph chartData={barGraphData} />
        </section>

        <section className="flex min-h-screen w-full items-center justify-center px-6 py-12">
          <BarGraphWithLabels
            chartData={balanceBarGraphData}
          />
        </section>

      </main>
    </div>
  );
};
