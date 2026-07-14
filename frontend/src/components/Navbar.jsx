import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";

function Navbar() {
  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        backgroundColor: "#1976d2",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <SmartToyIcon />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            AI CRM HCP
          </Typography>
        </Box>

        {/* Right Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Chip
            label="Field Representative"
            color="primary"
            variant="outlined"
            sx={{
              color: "#fff",
              borderColor: "#fff",
              fontWeight: 500,
            }}
          />

          <Avatar
            sx={{
              bgcolor: "#1565C0",
              width: 40,
              height: 40,
              fontWeight: 700,
            }}
          >
            FR
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;