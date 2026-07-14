import { useState } from "react";
import axios from "axios";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Stack,
  CircularProgress,
} from "@mui/material";

import SendIcon from "@mui/icons-material/Send";

function ChatPanel({ formData, setFormData }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello! Describe your interaction with the Healthcare Professional and I'll fill the form for you.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {

    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/chat/",
        {
          message: userMessage,
        }
      );

      console.log(response.data);

      // Autofill the form
      setFormData(response.data.extracted_data);

      // Show confirmation message
      const data = response.data.extracted_data;

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text:
            `✅ Information extracted successfully.

Doctor: ${data.hcp_name}

Type: ${data.interaction_type}

Please review the form and click Save Interaction.`,
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text:
            "❌ Unable to contact the AI server.",
        },
      ]);

    } finally {

      setLoading(false);

    }

  };

  return (
    <Paper
      elevation={2}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        p: 2,
        borderRadius: 3,
      }}
    >
      <Typography variant="h5" fontWeight={700}>
        AI Assistant
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2 }}
      >
        Describe your interaction naturally.
      </Typography>

      <Stack
        spacing={1.5}
        sx={{
          flex: 1,
          overflowY: "auto",
          mb: 2,
        }}
      >
        {messages.map((msg, index) => (
          <Box
            key={index}
            sx={{
              alignSelf:
                msg.sender === "user"
                  ? "flex-end"
                  : "flex-start",
              bgcolor:
                msg.sender === "user"
                  ? "#1976d2"
                  : "#f1f3f5",
              color:
                msg.sender === "user"
                  ? "#fff"
                  : "#000",
              px: 2,
              py: 1,
              borderRadius: 2,
              maxWidth: "90%",
            }}
          >
            {msg.text}
          </Box>
        ))}

        {loading && <CircularProgress size={25} />}
      </Stack>

      <TextField
        multiline
        rows={3}
        placeholder="Example: I met Dr Raj yesterday..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <Button
        sx={{ mt: 2 }}
        variant="contained"
        endIcon={<SendIcon />}
        onClick={handleSend}
      >
        Send
      </Button>
    </Paper>
  );
}

export default ChatPanel;