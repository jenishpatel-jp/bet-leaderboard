import { prisma } from "@/lib/prisma";
import { TransactionType } from "@/lib/generated/prisma/client";
import {
    getRoundIndex,
    getSeasonTimeRange,
    ROUND_LABELS,
    type Season,
} from "@/lib/stats/rounds";

import type { PlayerKey } from "@/lib/players";

export type RoundProfitData = {
    round: string;
    shawry: number;
    jp: number;
    shaz: number;
};

/**
 * Converts the database player name into the corresponding
 * property name used by the chart.
 */
const getPlayerKey = (playerName: string): PlayerKey => {
    switch (playerName.toLowerCase()) {
        case "shawry":
            return "shawry";

        case "jp":
            return "jp";

        case "shaz":
            return "shaz";

        default:
            throw new Error(`Unknown player: ${playerName}`);
    }
};

/**
 * Cumulative profit per player at the end of each round of the season,
 * up to the latest round that has a transaction.
 * Returns an empty array when the season has no bets yet.
 */
export const getRoundProfitData = async (
    season: Season
): Promise<RoundProfitData[]> => {
    const transactions = await prisma.betTransaction.findMany({
        where: {
            type: {
                not: TransactionType.DEPOSIT,
            },
            time: getSeasonTimeRange(season),
        },
        select: {
            time: true,
            amount: true,
            player: {
                select: {
                    name: true,
                },
            },
        },
        orderBy: {
            time: "asc",
        },
    });

    const profitChanges = ROUND_LABELS.map(() => ({
        shawry: 0,
        jp: 0,
        shaz: 0,
    }));

    let latestRoundIndex = -1;

    for (const transaction of transactions) {
        if (!transaction.player) {
            continue;
        }

        const roundIndex = getRoundIndex(transaction.time, season);

        if (roundIndex === null) {
            continue;
        }

        const playerKey = getPlayerKey(transaction.player.name);

        profitChanges[roundIndex][playerKey] += transaction.amount;

        latestRoundIndex = Math.max(latestRoundIndex, roundIndex);
    }

    const cumulativeProfit = {
        shawry: 0,
        jp: 0,
        shaz: 0,
    };

    return ROUND_LABELS
        .slice(0, latestRoundIndex + 1)
        .map((round, index) => {
            cumulativeProfit.shawry += profitChanges[index].shawry;
            cumulativeProfit.jp += profitChanges[index].jp;
            cumulativeProfit.shaz += profitChanges[index].shaz;

            return {
                round,
                shawry: Number(cumulativeProfit.shawry.toFixed(2)),
                jp: Number(cumulativeProfit.jp.toFixed(2)),
                shaz: Number(cumulativeProfit.shaz.toFixed(2)),
            };
        });
};
