import { Log } from "../middleware/logger.js";
import { Card, CardContent, Typography, Button, Stack } from "@mui/material";

export const HomePage = ({ onNavigateDashboard }) => {
  const handleBegin = () => {
    Log("frontend", "info", "page", "Navigated to dashboard");
    onNavigateDashboard();
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" component="h2" gutterBottom>
          Theme Control Center
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          This demo validates frontend logging across pages, API calls, auth, and theme state.
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={handleBegin}>
            Open Dashboard
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};
