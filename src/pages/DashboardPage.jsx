import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth.jsx";
import { fetchDashboardData } from "../api/productsApi.js";
import { Log } from "../middleware/logger.js";
import { DASHBOARD_API } from "../config/appConfig.js";
import { Card, CardContent, Typography, Button, Grid, CircularProgress, Alert, Stack } from "@mui/material";

export const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Log("frontend", "info", "page", "Dashboard loaded");
    const load = async () => {
      try {
        const dashboardItems = await fetchDashboardData();
        setItems(dashboardItems);
      } catch (fetchError) {
        setError(fetchError.message);
        Log("frontend", "error", "page", "Dashboard data load failed");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <div>
            <Typography variant="h4">Theme Dashboard</Typography>
            <Typography color="text.secondary">Monitor app themes, user preferences, and frontend events.</Typography>
          </div>
          <Button variant="outlined" onClick={logout}>
            Logout
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary" mb={2}>
          Signed in as: {user?.username ?? "guest"}
        </Typography>

        {loading && (
          <Stack alignItems="center" my={4}>
            <CircularProgress />
          </Stack>
        )}
        {error && <Alert severity="error">{error}</Alert>}

        <Grid container spacing={2} mt={1}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} key={item.id}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {item.name}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.company?.bs}
                  </Typography>
                  <Typography>{item.email}</Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    {item.company?.catchPhrase}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="caption" color="text.secondary" display="block" mt={3}>
          Dashboard data from: {DASHBOARD_API}
        </Typography>
      </CardContent>
    </Card>
  );
};
