"use client";

import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";
import { formatRoundLabel } from "@/lib/stats/rounds";
import { PLAYER_KEYS, PLAYER_NAMES, type PlayerKey } from "@/lib/players";
import type { SeasonComparison } from "@/lib/stats/seasonComparison";

import { formatMoney } from "./format";

type SeasonCompareChartProps = {
  comparison: SeasonComparison;
};

type Focus = "all" | PlayerKey;

const SeasonCompareChart = ({ comparison }: SeasonCompareChartProps) => {
  const { currentYear, previousYear, chartData, snapshotRound } = comparison;
  const [focus, setFocus] = useState<Focus>("all");

  const chartConfig = Object.fromEntries(
    PLAYER_KEYS.flatMap((key) => [
      [key, { label: `${PLAYER_NAMES[key]} ${currentYear}`, color: `var(--${key})` }],
      [
        `${key}Previous`,
        { label: `${PLAYER_NAMES[key]} ${previousYear}`, color: `var(--${key})` },
      ],
    ])
  ) satisfies ChartConfig;

  const isOn = (key: PlayerKey) => focus === "all" || focus === key;

  const focusOptions: { value: Focus; label: string }[] = [
    { value: "all", label: "All" },
    ...PLAYER_KEYS.map((key) => ({ value: key, label: PLAYER_NAMES[key] })),
  ];

  return (
    <Card className="w-full gap-0 rounded-sm border-0 bg-card p-0 shadow-sb-card ring-0">
      <CardHeader className="rounded-t-sm bg-(image:--sb-grad-header) px-4 py-3 text-white">
        <CardTitle className="text-sm font-bold text-white">
          Cumulative profit: {currentYear} over {previousYear}
        </CardTitle>
        <CardDescription className="text-xs text-white/80">
          Solid lines are {currentYear}, dashed lines are {previousYear}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Focus on a player"
            className="flex flex-wrap gap-2"
          >
            {focusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={focus === option.value}
                onClick={() => setFocus(option.value)}
                className={cn(
                  "min-h-10 rounded-sb-pill border px-4 text-sm font-medium transition-colors",
                  focus === option.value
                    ? "border-sb-blue bg-sb-blue text-white"
                    : "border-sb-odds-border bg-card text-sb-navy-text hover:bg-sb-odds-bg"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-[13px] text-sb-grey-text">
            <span className="flex items-center gap-2">
              <svg width="28" height="6" aria-hidden="true">
                <line x1="0" x2="28" y1="3" y2="3" stroke="var(--sb-navy-text)" strokeWidth="3" />
              </svg>
              {currentYear}
            </span>
            <span className="flex items-center gap-2">
              <svg width="28" height="6" aria-hidden="true">
                <line x1="0" x2="28" y1="3" y2="3" stroke="var(--sb-navy-text)" strokeWidth="2" strokeDasharray="5 4" opacity="0.6" />
              </svg>
              {previousYear}
            </span>
            {PLAYER_KEYS.map((key) => (
              <span key={key} className="flex items-center gap-1.5">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: `var(--${key})` }}
                />
                {PLAYER_NAMES[key]}
              </span>
            ))}
          </div>
        </div>

        <ChartContainer config={chartConfig} className="min-h-87.5 w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12, bottom: 12, top: 20 }}
          >
            <CartesianGrid vertical={false} stroke="var(--sb-divider)" />

            <XAxis
              dataKey="round"
              tick={{ fill: "var(--sb-grey-text)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={20}
              tickFormatter={formatRoundLabel}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${value}`}
              tick={{ fill: "var(--sb-grey-text)", fontSize: 11 }}
            />

            <ReferenceLine y={0} stroke="var(--sb-grey-mid)" strokeDasharray="3 3" />

            {snapshotRound && (
              <ReferenceLine
                x={snapshotRound}
                stroke="var(--sb-navy-text)"
                label={{
                  value: `NOW · ${formatRoundLabel(snapshotRound)}`,
                  position: "insideTopLeft",
                  fill: "var(--sb-navy-text)",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              />
            )}

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelClassName="text-foreground"
                  formatter={(value, name) => (
                    <div className="flex min-w-36 items-center justify-between gap-4">
                      <span className="text-foreground">
                        {chartConfig[name as keyof typeof chartConfig]?.label}
                      </span>
                      <span className="font-bold tabular-nums">
                        {formatMoney(Number(value))}
                      </span>
                    </div>
                  )}
                />
              }
            />

            {PLAYER_KEYS.map((key) => (
              <Line
                key={`${key}Previous`}
                dataKey={`${key}Previous`}
                type="monotone"
                stroke={`var(--color-${key}Previous)`}
                strokeWidth={2}
                strokeDasharray="5 4"
                strokeOpacity={isOn(key) ? 0.55 : 0.08}
                dot={false}
                isAnimationActive={false}
              />
            ))}

            {PLAYER_KEYS.map((key) => (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={`var(--color-${key})`}
                strokeWidth={3}
                strokeOpacity={isOn(key) ? 1 : 0.12}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default SeasonCompareChart;
