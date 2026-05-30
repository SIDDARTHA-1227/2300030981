import { Log } from "../middleware/logger.js";
import { Button } from "@mui/material";

export const LoginButton = ({ onClick, label, loading }) => {
  const handleClick = () => {
    Log("frontend", "info", "component", `${label} button clicked`);
    onClick();
  };

  return (
    <Button type="submit" variant="contained" onClick={handleClick} disabled={loading}>
      {loading ? `${label}...` : label}
    </Button>
  );
};
