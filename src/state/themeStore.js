import { Log } from "../middleware/logger.js";

export const getNextTheme = (currentTheme) => {
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  Log("frontend", "debug", "state", `Theme changed to ${nextTheme} mode`);
  return nextTheme;
};
