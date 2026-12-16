import { redirect } from "next/navigation";

import { getLatestActiveSeason } from "@/lib/stats/seasonComparison";

/**
 * The home page opens the most recent season that has bets.
 */
export default async function Home() {
  const season = await getLatestActiveSeason();

  redirect(`/${season.year}`);
}
