import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import type { BettingCardData } from "@/lib/stats/cardStats"

type BettingCardProps = {
    card: BettingCardData;
};

type Metric = {
  label: string;
  getValue: (
    player: BettingCardData["players"][number]
  ) => string | number;
  className?: string;
  getValueClassName?: (
    player: BettingCardData["players"][number]
  ) => string;
};


// Player identity chips. Amber carries ink text (yellow is never used as text on white).
const PLAYER_STYLES: Record<string, { chip: string }> = {
  Shawry: { chip: "bg-shawry text-white" },
  JP: { chip: "bg-jp text-sb-ink" },
  Shaz: { chip: "bg-shaz text-white" },
};

const DEFAULT_PLAYER_STYLE = {
  chip: "bg-sb-page text-sb-ink",
};

const getPlayerStyle = (playerName: string) => {
  return PLAYER_STYLES[playerName] ?? DEFAULT_PLAYER_STYLE;
};


const METRICS: Metric[] = [
  {
    label: "Wins",
    getValue: (player) => player.wins,
  },
  {
    label: "Losses",
    getValue: (player) => player.losses,
  },
  {
    label: "Cash Out",
    getValue: (player) => player.cashedOut,
  },
  {
    label: "Win %",
    className: "text-xl font-extrabold",
    getValue: (player) =>
      `${player.winPercentage.toFixed(1)}%`,
  },
  {
    label: "Profit",
    className: "text-xl font-extrabold",
    getValueClassName: (player) =>
      player.profit < 0 ? "text-sb-red" : "text-sb-green",
    getValue: (player) => {
      const formattedProfit = Math.abs(player.profit).toFixed(2);

      if (player.profit < 0) {
        return `-$${formattedProfit}`;
      }

      return `$${formattedProfit}`;
    },
  },
];

const BettingCard = ({ card } : BettingCardProps) => {
    
    return (
        <Card className="w-full gap-0 rounded-sm border-0 bg-card p-0 text-foreground shadow-sb-card ring-0">

            <CardHeader className="rounded-t-sm bg-(image:--sb-grad-header) px-4 py-3">
                <CardTitle className="text-center text-base font-bold text-white">
                    {card.title}
                </CardTitle>
                <CardDescription className="text-center text-xs text-white/80">
                    {card.description}
                </CardDescription>
            </CardHeader>

            <CardContent className="p-0">
                {/* Header */}
                <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] items-center border-b border-sb-divider px-4 py-3">
                    <div />

                    {card.players.map((player) => {
                      const playerStyle = getPlayerStyle(player.player);

                      return (
                        <div key={player.player} className="flex justify-center px-1">
                          <span
                            className={`rounded-xs px-2 py-1 text-sm font-bold ${playerStyle.chip}`}
                          >
                            {player.player}
                          </span>
                        </div>
                      );
                    })}
                </div>

                {METRICS.map((metric) => (
                <div
                    key={metric.label}
                    className={`grid grid-cols-[1.4fr_repeat(3,1fr)] border-b border-sb-divider px-4 py-3 last:border-b-0 ${
                        metric.className ?? "text-lg"
                    }`}
                >
                    <div className="flex items-center text-sm font-medium text-sb-grey-text">
                    {metric.label}
                    </div>

                    {card.players.map((player) => (
                        <div
                          key={`${metric.label}-${player.player}`}
                          className={`flex items-center justify-center px-2 py-1 text-center font-bold tabular-nums ${
                            metric.getValueClassName?.(player) ?? "text-sb-ink"
                          }`}
                        >
                          {metric.getValue(player)}
                        </div>
                    ))}
                  </div>
        ))}

            </CardContent>
        </Card>
    )
}

export default BettingCard