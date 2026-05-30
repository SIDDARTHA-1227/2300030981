import { useState } from "react";
import { useAuth } from "../hooks/useAuth.jsx";
import { Log } from "../middleware/logger.js";
import { LoginButton } from "../components/LoginButton.jsx";
import { Box, Card, CardContent, TextField, Typography, Stack, Alert, Button } from "@mui/material";

export const LoginPage = ({ onLogin }) => {
  const { login, signUp, error } = useAuth();
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignUp = mode === "signup";

  const handleSubmit = async (event) => {
    if (event?.preventDefault) {
      event.preventDefault();
    }

    Log("frontend", "info", "component", `${isSignUp ? "Signup" : "Login"} form submitted`);
    setLoading(true);

    try {
      if (isSignUp) {
        await signUp(username, password);
        Log("frontend", "info", "page", "Signup successful, navigated to dashboard");
      } else {
        await login(username, password);
        Log("frontend", "info", "page", "Navigated to dashboard");
      }
      onLogin();
    } catch (authError) {
      Log("frontend", "error", "component", `${isSignUp ? "Signup" : "Login"} failed`);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    const nextMode = isSignUp ? "login" : "signup";
    setMode(nextMode);
    Log("frontend", "info", "component", `Switched to ${nextMode} mode`);
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" component="h2" gutterBottom>
          {isSignUp ? "Create an account" : "Login"}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          {isSignUp ? "Sign up to access the dashboard and logging demo." : "Sign in to continue to the logging dashboard."}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              fullWidth
              required
            />
            <LoginButton onClick={handleSubmit} label={isSignUp ? "Sign Up" : "Sign In"} loading={loading} />
            <Button variant="outlined" onClick={toggleMode}>
              {isSignUp ? "Already have an account? Login" : "New here? Sign Up"}
            </Button>
            {error && <Alert severity="error">{error}</Alert>}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};
