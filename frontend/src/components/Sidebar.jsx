import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import NoteAltOutlinedIcon from "@mui/icons-material/NoteAltOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

function Sidebar({currentPage, setPage}) {
  return (
    <Box
      sx={{
        width: 250,
        minWidth: 250,
        height: "calc(100vh - 64px)",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Sidebar Title */}
      <Box sx={{ p: 3 }}>
        <Typography
          variant="subtitle2"
          sx={{
            color: "#6B7280",
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          NAVIGATION
        </Typography>
      </Box>

      <Divider />

      <List sx={{ mt: 1 }}>

        {/* Log Interaction */}
        <ListItem disablePadding>
          <ListItemButton
            selected={currentPage === "dashboard"}
            onClick={() => setPage("dashboard")}
            sx={{
              mx: 1,
              borderRadius: 2,
            }}
          >
            <ListItemIcon>
              <NoteAltOutlinedIcon color="primary" />
            </ListItemIcon>

            <ListItemText primary="Log Interaction" />
          </ListItemButton>
        </ListItem>

        {/* Interaction History */}
        <ListItem disablePadding>
          <ListItemButton
          selected={currentPage === "history"}
          onClick={() => setPage("history")}
            sx={{
              mx: 1,
              borderRadius: 2,
            }}
          >
            <ListItemIcon>
              <HistoryOutlinedIcon />
            </ListItemIcon>

            <ListItemText primary="Interaction History" />
          </ListItemButton>
        </ListItem>

        {/* Settings */}
        <ListItem disablePadding>
          <ListItemButton disabled
            sx={{
              mx: 1,
              borderRadius: 2,
            }}
          >
            <ListItemIcon>
              <SettingsOutlinedIcon />
            </ListItemIcon>

            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>

      </List>

      {/* Bottom Branding */}
      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      <Box sx={{ p: 2 }}>
        <Typography
          variant="caption"
          color="text.secondary"
        >
          AI CRM HCP v1.0
        </Typography>
      </Box>
    </Box>
  );
}

export default Sidebar;