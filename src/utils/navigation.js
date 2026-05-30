import { Log } from "../middleware/logger.js";

export const navigate = (pageName) => {
  Log("frontend", "info", "utils", `Navigated to ${pageName}`);
  return pageName;
};
