import { useMemo, useState } from "react";
import { AuthProvider } from "./hooks/useAuth.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { navigate } from "./utils/navigation.js";
import { getNextTheme } from "./state/themeStore.js";
import { ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, Button, Container, Box, Typography } from "@mui/material";

const views = {
  login: "login",
  home: "home",
  dashboard: "dashboard",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(views.login);
  const [theme, setTheme] = useState("light");

  const materialTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: theme,
          primary: {
            main: "#1976d2",
          },
        },
      }),
    [theme]
  );

  const handleNavigate = (page) => {
    if (page !== currentPage) {
      setCurrentPage(navigate(page));
    }
  };

  const toggleTheme = () => {
    setTheme(getNextTheme(theme));
  };

  return (
    <ThemeProvider theme={materialTheme}>
      <CssBaseline />
      <AuthProvider>
        <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
          <AppBar position="sticky">
            <Toolbar sx={{ justifyContent: "space-between" }}>
              <Box>
                <Button color="inherit" onClick={() => handleNavigate(views.home)}>
                  Home
                </Button>
                <Button color="inherit" onClick={() => handleNavigate(views.dashboard)}>
                  Dashboard
                </Button>
                <Button color="inherit" onClick={() => handleNavigate(views.login)}>
                  Login
                </Button>
              </Box>
              <Button color="inherit" onClick={toggleTheme}>
                Toggle {theme === "light" ? "Dark" : "Light"}
              </Button>
            </Toolbar>
          </AppBar>

          <Container maxWidth="md" sx={{ py: 4 }}>
            {currentPage === views.login && <LoginPage onLogin={() => handleNavigate(views.dashboard)} />}
            {currentPage === views.home && <HomePage onNavigateDashboard={() => handleNavigate(views.dashboard)} />}
            {currentPage === views.dashboard && <DashboardPage />}
          </Container>
        </Box>
      </AuthProvider>
    </ThemeProvider>
  );
}
