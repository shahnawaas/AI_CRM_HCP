import { Box } from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import InteractionHistory from "../components/InteractionHistory";

function History({ setPage }) {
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
                    currentPage="history"
                    setPage={setPage}
                />

                <Box
                    sx={{
                        flex: 1,
                        p: 3,
                        overflow: "auto",
                    }}
                >
                    <InteractionHistory />
                </Box>
            </Box>
        </Box>
    );
}

export default History;