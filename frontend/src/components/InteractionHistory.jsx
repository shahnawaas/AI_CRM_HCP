import { useEffect, useState } from "react";
import axios from "axios";

import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
} from "@mui/material";

function InteractionHistory() {
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInteractions();
  }, []);

  const fetchInteractions = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/interactions/"
      );

      setInteractions(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        fontWeight={700}
        mb={3}
      >
        Interaction History
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>HCP Name</b></TableCell>
            <TableCell><b>Type</b></TableCell>
            <TableCell><b>Date</b></TableCell>
            <TableCell><b>Sentiment</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {interactions.map((interaction) => (
            <TableRow key={interaction.id}>
              <TableCell>{interaction.hcp_name}</TableCell>
              <TableCell>{interaction.interaction_type}</TableCell>
              <TableCell>{interaction.interaction_date}</TableCell>
              <TableCell>{interaction.sentiment}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default InteractionHistory;