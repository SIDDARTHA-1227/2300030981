import { DASHBOARD_API } from "../config/appConfig.js";
import { Log } from "../middleware/logger.js";

export const fetchDashboardData = async () => {
  Log("frontend", "info", "api", "Fetching dashboard data");

  try {
    const response = await fetch(DASHBOARD_API);
    if (!response.ok) {
      Log("frontend", "error", "api", "Failed to fetch dashboard data");
      throw new Error("Dashboard request failed.");
    }

    const data = await response.json();
    Log("frontend", "info", "api", "Dashboard data loaded");
    return data;
  } catch (error) {
    Log("frontend", "error", "api", "Fetching dashboard data failed");
    throw error;
  }
};
