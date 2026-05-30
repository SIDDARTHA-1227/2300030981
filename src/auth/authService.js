import { AUTH_API } from "../config/appConfig.js";
import { Log } from "../middleware/logger.js";

const validateCredentials = (username, password) => {
  const isValid = username.trim() !== "" && password.trim() !== "";
  if (!isValid) {
    Log("frontend", "warn", "auth", "Invalid auth credentials");
    throw new Error("Please enter username and password.");
  }
};

export const loginUser = async (username, password) => {
  Log("frontend", "info", "auth", "User login initiated");
  validateCredentials(username, password);

  try {
    const response = await fetch(AUTH_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      Log("frontend", "error", "auth", "Login request failed");
      throw new Error("Login failed.");
    }

    const data = await response.json();
    Log("frontend", "info", "auth", "Login successful");
    return {
      token: `demo-token-${data.id ?? "1"}`,
      username,
    };
  } catch (error) {
    Log("frontend", "error", "auth", "Login failed with network error");
    throw error;
  }
};

export const registerUser = async (username, password) => {
  Log("frontend", "info", "auth", "User signup initiated");
  validateCredentials(username, password);

  try {
    const response = await fetch(AUTH_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      Log("frontend", "error", "auth", "Signup request failed");
      throw new Error("Signup failed.");
    }

    const data = await response.json();
    Log("frontend", "info", "auth", "Signup successful");
    return {
      token: `demo-token-${data.id ?? "1"}`,
      username,
    };
  } catch (error) {
    Log("frontend", "error", "auth", "Signup failed with network error");
    throw error;
  }
};
