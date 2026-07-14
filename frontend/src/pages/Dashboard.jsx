import { useSelector, useDispatch } from "react-redux";
import { setFormData } from "../redux/formSlice";

import { Box } from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

function Dashboard({ setPage }) {
  const formData = useSelector((state) => state.form);

  const dispatch = useDispatch();

  const updateFormData = (data) => {
    dispatch(setFormData(data));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fb",
      }}
    >
      <Navbar />

      <Box
        sx={{
          display: "flex",
          height: "calc(100vh - 64px)",
        }}
      >
        <Sidebar
          currentPage="dashboard"
          setPage={setPage}
        />

        <Box
          sx={{
            flex: 1,
            display: "flex",
            gap: 3,
            p: 3,
            overflow: "auto",
          }}
        >
          {/* Left Panel */}
          <Box
            sx={{
              flex: 2,
              minWidth: 0,
            }}
          >
            <InteractionForm
              formData={formData}
              setFormData={updateFormData}
            />
          </Box>

          {/* Right Panel */}
          <Box
            sx={{
              flex: 1,
              minWidth: 360,
              maxWidth: 420,
            }}
          >
            <ChatPanel
              formData={formData}
              setFormData={updateFormData}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;