const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
const DAYS_PER_ROUND = 7;

export type Season = {
  year: number;
  /** First day of Round 0 (the opening period), UTC date only. */
  roundZeroStart: number;
  /**
   * First day of Round 1, UTC date only.
   * From Round 1 onwards, rounds run Tuesday to Monday.
   */
  roundOneStart: number;
};

/**
 * Every season the leaderboard tracks, oldest first.
 *
 * To add a new season, append it here with its Round 0 and
 * Round 1 start dates (months are zero-based: 2 = March).
 */
export const SEASONS: Season[] = [
  {
    year: 2026,
    // Monday 2 March to Monday 9 March 2026
    roundZeroStart: Date.UTC(2026, 2, 2),
    roundOneStart: Date.UTC(2026, 2, 10),
  },
  {
    year: 2027,
    // TODO: confirm against the 2027 AFL fixture.
    // Assumed to mirror 2026: Monday 1 March, Round 1 from Tuesday 9 March.
    roundZeroStart: Date.UTC(2027, 2, 1),
    roundOneStart: Date.UTC(2027, 2, 9),
  },
];

export function getSeason(year: number): Season | undefined {
  return SEASONS.find((season) => season.year === year);
}

/** The season before the given one, if the leaderboard tracks it. */
export function getPreviousSeason(season: Season): Season | undefined {
  const index = SEASONS.findIndex((s) => s.year === season.year);
  return index > 0 ? SEASONS[index - 1] : undefined;
}

export const ROUND_LABELS = [
  ...Array.from({ length: 25 }, (_, index) => `Round ${index}`),
  "Wild Card Round",
  "Finals Week 1",
  "Semi Finals",
  "Preliminary Finals",
  "Grand Final",
] as const;

/** Short axis label for a round: "Round 4" => "R4", "Grand Final" => "GF". */
export function formatRoundLabel(value: string): string {
  if (value.startsWith("Round ")) {
    return value.replace("Round ", "R");
  }

  switch (value) {
    case "Wild Card Round":
      return "WC";
    case "Finals Week 1":
      return "FW1";
    case "Semi Finals":
      return "SF";
    case "Preliminary Finals":
      return "PF";
    case "Grand Final":
      return "GF";
    default:
      return value;
  }
}

/**
 * Last day (exclusive) covered by the season's rounds:
 * the day after the Grand Final week ends.
 */
export function getSeasonEnd(season: Season): number {
  return (
    season.roundOneStart +
    (ROUND_LABELS.length - 1) * DAYS_PER_ROUND * MILLISECONDS_PER_DAY
  );
}

function getDateOnlyValue(date: Date): number {
  return Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  );
}

/** True when the transaction happened before the season's Round 0. */
export function isBeforeSeason(date: Date, season: Season): boolean {
  return getDateOnlyValue(date) < season.roundZeroStart;
}

/**
 * Returns the zero-based round/stage index of a transaction within
 * the given season, or null when it falls outside that season.
 */
export function getRoundIndex(date: Date, season: Season): number | null {
  const transactionDate = getDateOnlyValue(date);

  if (transactionDate < season.roundZeroStart) {
    return null;
  }

  if (transactionDate < season.roundOneStart) {
    return 0;
  }

  const differenceInDays = Math.floor(
    (transactionDate - season.roundOneStart) / MILLISECONDS_PER_DAY
  );

  const roundIndex = 1 + Math.floor(differenceInDays / DAYS_PER_ROUND);

  if (roundIndex >= ROUND_LABELS.length) {
    return null;
  }

  return roundIndex;
}

/** Prisma `time` filter covering exactly one season's rounds. */
export function getSeasonTimeRange(season: Season) {
  return {
    gte: new Date(season.roundZeroStart),
    lt: new Date(getSeasonEnd(season)),
  };
}
