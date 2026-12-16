import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatRoundLabel } from "@/lib/stats/rounds";
import type { SeasonComparison } from "@/lib/stats/seasonComparison";

import { formatMoney, PLAYER_CHIP, valueColour } from "./format";

type SnapshotTableProps = {
  comparison: SeasonComparison;
};

const SnapshotTable = ({ comparison }: SnapshotTableProps) => {
  const { currentYear, previousYear, snapshotRound, players } = comparison;
  const at = snapshotRound ? formatRoundLabel(snapshotRound) : null;

  return (
    <section className="w-full overflow-hidden rounded-sm bg-card shadow-sb-card">
      <div className="bg-(image:--sb-grad-header) px-4 py-3">
        <h2 className="text-sm font-bold text-white">
          {snapshotRound ? `Snapshot at ${snapshotRound}` : "Snapshot"}
        </h2>
        {!snapshotRound && (
          <p className="text-xs text-white/80">
            The {currentYear} columns fill in once {currentYear} bets are
            imported.
          </p>
        )}
      </div>

      <Table>
        <TableHeader className="bg-sb-odds-bg">
          <TableRow>
            <TableHead className="w-1/5 text-xs font-bold uppercase text-sb-grey-text">
              Player
            </TableHead>
            <TableHead className="text-right text-xs font-bold uppercase text-sb-grey-text">
              {previousYear}
              {at && ` at ${at}`}
            </TableHead>
            <TableHead className="text-right text-xs font-bold uppercase text-sb-grey-text">
              {currentYear}
              {at && ` at ${at}`}
            </TableHead>
            <TableHead className="text-right text-xs font-bold uppercase text-sb-grey-text">
              Change
            </TableHead>
            <TableHead className="text-right text-xs font-bold uppercase text-sb-grey-text">
              {previousYear} final
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {players.map((player) => (
            <TableRow key={player.key}>
              <TableCell>
                <span
                  className={`rounded-sb-pill px-3 py-1 text-xs font-bold ${PLAYER_CHIP[player.key]}`}
                >
                  {player.name}
                </span>
              </TableCell>
              <TableCell
                className={`text-right tabular-nums ${valueColour(player.previousAtRound)}`}
              >
                {formatMoney(player.previousAtRound)}
              </TableCell>
              <TableCell
                className={`text-right font-bold tabular-nums ${valueColour(player.currentAtRound)}`}
              >
                {formatMoney(player.currentAtRound)}
              </TableCell>
              <TableCell className="text-right">
                {player.change === null ? (
                  <span className="text-sb-grey-text">—</span>
                ) : (
                  <span
                    className={`rounded-sb-pill px-2.5 py-0.5 font-bold tabular-nums ${
                      player.change < 0
                        ? "bg-sb-red-tint text-sb-red"
                        : "bg-sb-green-tint text-sb-green-text"
                    }`}
                  >
                    {player.change < 0 ? "▼" : "▲"}{" "}
                    {formatMoney(Math.abs(player.change)).replace("+", "")}{" "}
                    {player.change < 0 ? "behind" : "ahead"}
                  </span>
                )}
              </TableCell>
              <TableCell
                className={`text-right tabular-nums ${valueColour(player.previousFinal)}`}
              >
                {formatMoney(player.previousFinal)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
};

export default SnapshotTable;
