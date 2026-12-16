"use client"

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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import type { RoundProfitData } from "@/lib/stats/roundProfit";

import ChartGlowDefs from "@/app/components/charts/ChartGlowDefs";

export const description = "Aggregated betting profit by AFL round";

type LineGraphProps = {
  chartData: RoundProfitData[];
  year: number;
};

const chartConfig = {
  shawry: {
    label: "Shawry",
    color: "var(--chart-1)",
  },
  jp: {
    label: "JP",
    color: "var(--chart-2)",
  },
  shaz: {
    label: "Shaz",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

function formatRoundLabel(value: string): string {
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

const LineGraph = ({ chartData, year }: LineGraphProps) => {
    return (
        <Card className="w-full lg:w-3/4 m-2 gap-0 rounded-sm border-0 bg-card p-0 shadow-sb-card ring-0">

            <CardHeader className="rounded-t-sm bg-(image:--sb-grad-header) px-4 py-3 text-white">
                <CardTitle className="text-sm font-bold text-white">Aggregated profit by round</CardTitle>
                <CardDescription className="text-xs text-white/80">Running betting profit throughout the {year} AFL season</CardDescription>
            </CardHeader>

            <CardContent className="p-4">

                <ChartContainer 
                    config={chartConfig}
                    className="min-h-87.5 w-full"
                    >

                <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                    left: 12,
                    right: 12,
                    bottom: 12,
                    top: 12
                    }}
                >
                    <ChartGlowDefs />


                    <CartesianGrid vertical={false} stroke="var(--sb-divider)" />

                    <XAxis
                    dataKey="round"
                    tick={{
                      fill: "var(--sb-grey-text)",
                      fontSize: 11
                    }}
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
                    tick={{
                      fill: "var(--sb-grey-text)",
                      fontSize: 11
                    }}
                    />

                    <ReferenceLine
                        y={0}
                        stroke="var(--sb-grey-mid)"
                        strokeDasharray="3 3"
                        />

                    <ChartTooltip 
                        cursor={false} 
                        content={
                        <ChartTooltipContent 
                            labelClassName="text-foreground"
                              formatter={(value, name) => {
                                const playerKey = name as keyof typeof chartConfig;
                                const player = chartConfig[playerKey];

                                return (
                                  <div className="flex min-w-32.5 items-center justify-between gap-4">
                                    <span className="text-foreground">
                                      {player?.label}
                                    </span>

                                    <span
                                      className="font-bold tabular-nums"
                                      style={{
                                        color: `var(--color-${playerKey})`,
                                      }}
                                    >
                                      ${Number(value).toFixed(2)}
                                    </span>
                                  </div>
                                );
                              }}
                            />
                          } 
                    />

                    <ChartLegend 
                      content={
                        <ChartLegendContent 
                          className="text-foreground"
                        />} />

                    <Line
                        dataKey="shawry"
                        type="monotone"
                        stroke="var(--color-shawry)"
                        strokeWidth={2.5}
                        dot={false}
                        filter="url(#shawryGlow)"
                        />
                    <Line
                        dataKey="jp"
                        type="monotone"
                        stroke="var(--color-jp)"
                        strokeWidth={2.5}
                        dot={false}
                        filter="url(#jpGlow)"
                    />
                    <Line
                        dataKey="shaz"
                        type="monotone"
                        stroke="var(--color-shaz)"
                        strokeWidth={2.5}
                        dot={false}
                        filter="url(#shazGlow)"
                    />
                </LineChart>
                </ChartContainer>
            </CardContent>
    </Card>
    )
}

export default LineGraph