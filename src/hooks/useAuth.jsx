import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../auth/authService.js";
import { Log } from "../middleware/logger.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const login = async (username, password) => {
    try {
      const tokenData = await loginUser(username, password);
      setUser({ username, token: tokenData.token });
      setError(null);
      Log("frontend", "info", "hook", "User login completed");
      return tokenData;
    } catch (loginError) {
      setError(loginError.message);
      Log("frontend", "error", "hook", "User login error");
      throw loginError;
    }
  };

  const signUp = async (username, password) => {
    try {
      const tokenData = await registerUser(username, password);
      setUser({ username, token: tokenData.token });
      setError(null);
      Log("frontend", "info", "hook", "User signup completed");
      return tokenData;
    } catch (signUpError) {
      setError(signUpError.message);
      Log("frontend", "error", "hook", "User signup error");
      throw signUpError;
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    Log("frontend", "info", "hook", "User logged out");
  };

  return (
    <AuthContext.Provider value={{ user, error, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
