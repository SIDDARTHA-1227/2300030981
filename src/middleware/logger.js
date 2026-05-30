import {
  LOG_API,
  LOG_AUTH_TOKEN,
  ALLOWED_STACKS,
  ALLOWED_LEVELS,
  ALLOWED_PACKAGES,
} from "../config/loggerConfig.js";

const normalize = (value) => typeof value === "string" && value.trim().toLowerCase();

const validate = (value, allowed, name) => {
  if (!allowed.includes(value)) {
    throw new Error(`Logger validation failed: invalid ${name} '${value}'`);
  }
};

export const Log = async (stack, level, packageName, message) => {
  const normalizedStack = normalize(stack);
  const normalizedLevel = normalize(level);
  const normalizedPackage = normalize(packageName);
  const normalizedMessage = typeof message === "string" ? message.trim() : "";

  try {
    validate(normalizedStack, ALLOWED_STACKS, "stack");
    validate(normalizedLevel, ALLOWED_LEVELS, "level");
    validate(normalizedPackage, ALLOWED_PACKAGES, "package");

    const headers = {
      "Content-Type": "application/json",
    };

    if (LOG_AUTH_TOKEN) {
      headers.Authorization = `Bearer ${LOG_AUTH_TOKEN}`;
    }

    const response = await fetch(LOG_API, {
      method: "POST",
      headers,
      body: JSON.stringify({
        stack: normalizedStack,
        level: normalizedLevel,
        package: normalizedPackage,
        message: normalizedMessage,
      }),
    });

    if (!response.ok) {
      console.warn("Logging request failed with status:", response.status);
      return;
    }

    const data = await response.json();
    console.log("Log created:", data);
  } catch (error) {
    console.error("Logging failed:", error);
  }
};
