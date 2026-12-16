import { prisma } from "@/lib/prisma";
import { TransactionType } from "@/lib/generated/prisma/client";
import { PLAYER_KEYS, PLAYER_NAMES, type PlayerKey } from "@/lib/players";
import {
  getRoundProfitData,
  type RoundProfitData,
} from "@/lib/stats/roundProfit";
import {
  getSeasonTimeRange,
  ROUND_LABELS,
  SEASONS,
  type Season,
} from "@/lib/stats/rounds";

/**
 * One row of the overlay chart: this season's cumulative profit
 * (`shawry`, ...) beside last season's (`shawryPrevious`, ...).
 * A missing value means the season has not reached that round.
 */
export type ComparisonChartRow = {
  round: string;
} & Partial<Record<PlayerKey | `${PlayerKey}Previous`, number>>;

export type PlayerSnapshot = {
  key: PlayerKey;
  name: string;
  previousAtRound: number | null;
  currentAtRound: number | null;
  change: number | null;
  previousFinal: number | null;
};

export type SeasonComparison = {
  currentYear: number;
  previousYear: number;
  /** Label of the latest round this season has reached, or null if none. */
  snapshotRound: string | null;
  chartData: ComparisonChartRow[];
  players: PlayerSnapshot[];
};

const round2 = (value: number) => Number(value.toFixed(2));

export async function getSeasonComparison(
  current: Season,
  previous: Season
): Promise<SeasonComparison> {
  const [currentData, previousData] = await Promise.all([
    getRoundProfitData(current),
    getRoundProfitData(previous),
  ]);

  const length = Math.max(currentData.length, previousData.length);

  const chartData: ComparisonChartRow[] = ROUND_LABELS.slice(0, length).map(
    (round, index) => {
      const row: ComparisonChartRow = { round };

      for (const key of PLAYER_KEYS) {
        if (index < currentData.length) {
          row[key] = currentData[index][key];
        }

        if (index < previousData.length) {
          row[`${key}Previous`] = previousData[index][key];
        }
      }

      return row;
    }
  );

  const snapshotIndex = currentData.length - 1;

  // Last season's profit at the same round. If last season's data
  // stops earlier, its final total is the best like-for-like value.
  const valueAt = (data: RoundProfitData[], index: number, key: PlayerKey) =>
    data.length === 0 ? null : data[Math.min(index, data.length - 1)][key];

  const players = PLAYER_KEYS.map((key): PlayerSnapshot => {
    const currentAtRound =
      snapshotIndex >= 0 ? currentData[snapshotIndex][key] : null;
    const previousAtRound =
      snapshotIndex >= 0 ? valueAt(previousData, snapshotIndex, key) : null;

    return {
      key,
      name: PLAYER_NAMES[key],
      currentAtRound,
      previousAtRound,
      change:
        currentAtRound !== null && previousAtRound !== null
          ? round2(currentAtRound - previousAtRound)
          : null,
      previousFinal: valueAt(previousData, previousData.length - 1, key),
    };
  });

  return {
    currentYear: current.year,
    previousYear: previous.year,
    snapshotRound: snapshotIndex >= 0 ? ROUND_LABELS[snapshotIndex] : null,
    chartData,
    players,
  };
}

/**
 * The most recent season that has any bets, falling back to the
 * first season when the database is empty.
 */
export async function getLatestActiveSeason(): Promise<Season> {
  for (const season of [...SEASONS].reverse()) {
    const bet = await prisma.betTransaction.findFirst({
      where: {
        type: { not: TransactionType.DEPOSIT },
        time: getSeasonTimeRange(season),
      },
      select: { id: true },
    });

    if (bet) {
      return season;
    }
  }

  return SEASONS[0];
}
