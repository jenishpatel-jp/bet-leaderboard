"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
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

import ChartGlowDefs from "@/app/components/charts/ChartGlowDefs";

import type { BarGraphData } from "@/lib/stats/barGraph";

type BarGraphProps = {
  chartData: BarGraphData[];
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

function formatCurrency(value: number): string {
  const absoluteValue = Math.abs(value).toFixed(2);

  return value < 0
    ? `-$${absoluteValue}`
    : `$${absoluteValue}`;
}

const BarGraph = ({ chartData }: BarGraphProps) => {
  return (
    <Card className="w-full lg:w-3/4 m-2 gap-0 rounded-sm border-0 bg-card p-0 shadow-sb-card ring-0">
      <CardHeader className="rounded-t-sm bg-(image:--sb-grad-header) px-4 py-3 text-white">
        <CardTitle className="text-sm font-bold text-white">
          Return and account balance by round
        </CardTitle>

        <CardDescription className="text-xs text-white/80">
          Individual round returns
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4">
        <ChartContainer
          config={chartConfig}
          className="min-h-100 w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 16,
              right: 24,
              bottom: 12,
              left: 12,
            }}
          >
            <CartesianGrid vertical={false} stroke="var(--sb-divider)" />
            <ChartGlowDefs />

            <XAxis
              dataKey="round"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={16}
              tickFormatter={formatRoundLabel}
              tick={{
                      fill: "var(--sb-grey-text)",
                      fontSize: 11
                    }}
            />

            {/* Player return axis */}
            <YAxis
              yAxisId="return"
              orientation="left"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) =>
                formatCurrency(Number(value))
              }
              tick=
              {{
                fill: "var(--sb-grey-text)",
                fontSize: 11
            }}
            />

            <ReferenceLine
              yAxisId="return"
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
              content={<ChartLegendContent />}
              className="text-foreground"
            />

            <Bar
              yAxisId="return"
              dataKey="shawry"
              fill="var(--color-shawry)"
              radius={[4, 4, 0, 0]}
              filter="url(#shawryGlow)"
            />

            <Bar
              yAxisId="return"
              dataKey="jp"
              fill="var(--color-jp)"
              radius={[4, 4, 0, 0]}
              filter="url(#jpGlow)"
            />

            <Bar
              yAxisId="return"
              dataKey="shaz"
              fill="var(--color-shaz)"
              radius={[4, 4, 0, 0]}
              filter="url(#shazGlow)"
            />

          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default BarGraph;