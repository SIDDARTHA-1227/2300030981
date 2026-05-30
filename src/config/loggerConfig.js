export const LOG_API = "http://4.224.186.213/evaluation-service/logs";
export const LOG_AUTH_TOKEN = import.meta.env.VITE_LOG_AUTH_TOKEN || "";
export const ALLOWED_STACKS = ["frontend"];
export const ALLOWED_LEVELS = ["debug", "info", "warn", "error", "fatal"];
export const ALLOWED_PACKAGES = [
  "api",
  "component",
  "hook",
  "page",
  "state",
  "style",
  "auth",
  "config",
  "middleware",
  "utils",
];
