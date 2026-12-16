import Link from "next/link";

import type { SeasonComparison } from "@/lib/stats/seasonComparison";

import { formatMoney, PLAYER_CHIP } from "./format";

type PaceStripProps = {
  comparison: SeasonComparison;
};

/**
 * One line per player: how far ahead of or behind last season's
 * pace they are at the latest round.
 */
const PaceStrip = ({ comparison }: PaceStripProps) => {
  const { previousYear, snapshotRound, players } = comparison;

  if (!snapshotRound) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 rounded-sm bg-card p-4 shadow-sb-card sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-bold text-sb-navy-text">
        vs {previousYear} at {snapshotRound}
      </p>

      <ul className="flex flex-wrap gap-2">
        {players.map((player) => {
          const ahead = (player.change ?? 0) >= 0;

          return (
            <li
              key={player.key}
              className="flex items-center gap-2 rounded-sb-pill bg-sb-page py-1 pr-3 pl-1 text-sm"
            >
              <span
                className={`rounded-sb-pill px-2.5 py-0.5 text-xs font-bold ${PLAYER_CHIP[player.key]}`}
              >
                {player.name}
              </span>
              <span
                className={`font-bold tabular-nums ${ahead ? "text-sb-green-text" : "text-sb-red"}`}
              >
                {formatMoney(player.change)} {ahead ? "ahead" : "behind"}
              </span>
            </li>
          );
        })}
      </ul>

      <Link
        href="/compare"
        className="text-sm font-medium text-sb-blue-link hover:underline"
      >
        Full comparison
      </Link>
    </div>
  );
};

export default PaceStrip;
