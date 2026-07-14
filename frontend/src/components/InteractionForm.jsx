import { Paper, Typography, TextField, Button, MenuItem, Box, Divider } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import axios from "axios";

function InteractionForm({ formData, setFormData }) {

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSave = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/interactions/",
        formData
      );

      alert("Interaction saved successfully!");

      console.log(response.data);

    } catch (error) {
      console.error(error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Error:", error.response.data);

        alert(JSON.stringify(error.response.data));
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 4,
        borderRadius: 3,
        backgroundColor: "#fff",
        height: "calc(100vh - 130px)",
        overflowY: "auto",
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        gutterBottom
      >
        Log HCP Interaction
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Log interaction manually or use the AI Assistant to automatically
        populate interaction details.
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* First Row */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "2fr 1.5fr 1.5fr",
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          fullWidth
          label="HCP Name"
          name="hcp_name"
          value={formData.hcp_name}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          label="Interaction Type"
          name="interaction_type"
          value={formData.interaction_type}
          onChange={handleChange}
        >
          <MenuItem value="Visit">Visit</MenuItem>
          <MenuItem value="Call">Call</MenuItem>
          <MenuItem value="Email">Email</MenuItem>
          <MenuItem value="Conference">Conference</MenuItem>
          <MenuItem value="Meeting">Meeting</MenuItem>
        </TextField>

        <TextField
          fullWidth
          label="Interaction Date"
          type="date"
          name="interaction_date"
          value={formData.interaction_date}
          onChange={handleChange}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      </Box>

      {/* Attendees */}

      <TextField
        fullWidth
        label="Attendees"
        name="attendees"
        value={formData.attendees}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      {/* Discussion */}

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Discussion"
        name="discussion"
        value={formData.discussion}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      {/* Topics + Resources */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          fullWidth
          label="Topics Discussed"
          name="topics_discussed"
          value={formData.topics_discussed}
          slotProps={{
            htmlInput: {
              readOnly: true,
            },
          }}
        />

        <TextField
          fullWidth
          label="Resources Shared"
          name="resources_shared"
          value={formData.resources_shared}
          slotProps={{
            htmlInput: {
              readOnly: true,
            },
          }}
        />
      </Box>

      {/* Summary */}

      <TextField
        fullWidth
        multiline
        rows={3}
        label="AI Summary"
        name="summary"
        value={formData.summary}
        sx={{ mb: 2 }}
        slotProps={{
          htmlInput: {
            readOnly: true,
          },
        }}
      />

      {/* Follow-up + Sentiment */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 2,
          mb: 4,
        }}
      >
        <TextField
          fullWidth
          multiline
          rows={2}
          label="Follow-up Actions"
          name="follow_up_actions"
          value={formData.follow_up_actions}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          label="Sentiment"
          name="sentiment"
          value={formData.sentiment}
          slotProps={{
            htmlInput: {
              readOnly: true,
            },
          }}
        >
          <MenuItem value="Positive">Positive</MenuItem>
          <MenuItem value="Neutral">Neutral</MenuItem>
          <MenuItem value="Negative">Negative</MenuItem>
        </TextField>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Save */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="contained"
          size="large"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          sx={{
            px: 5,
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          Save Interaction
        </Button>
      </Box>
    </Paper>
  );
}

export default InteractionForm;