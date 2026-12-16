/**
 * Player keys and display names. Kept free of database imports so
 * client components can use them.
 */
export type PlayerKey = "shawry" | "jp" | "shaz";

export const PLAYER_KEYS: PlayerKey[] = ["shawry", "jp", "shaz"];

export const PLAYER_NAMES: Record<PlayerKey, string> = {
  shawry: "Shawry",
  jp: "JP",
  shaz: "Shaz",
};
