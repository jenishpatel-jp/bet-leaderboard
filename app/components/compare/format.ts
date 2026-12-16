import type { PlayerKey } from "@/lib/players";

/** "+$48", "−$59", "$0". Rounds to whole dollars. */
export function formatMoney(value: number | null): string {
  if (value === null) {
    return "—";
  }

  const rounded = Math.round(value);

  if (rounded === 0) {
    return "$0";
  }

  return `${rounded < 0 ? "−" : "+"}$${Math.abs(rounded)}`;
}

/** Text colour class for a profit or change value. */
export function valueColour(value: number | null): string {
  if (value === null || Math.round(value) === 0) {
    return "text-sb-grey-text";
  }

  return value < 0 ? "text-sb-red" : "text-sb-green-text";
}

/** Player identity chips. Amber carries ink text. */
export const PLAYER_CHIP: Record<PlayerKey, string> = {
  shawry: "bg-shawry text-white",
  jp: "bg-jp text-sb-ink",
  shaz: "bg-shaz text-white",
};
