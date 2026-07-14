import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import History from "./pages/History";

function App() {
  const [page, setPage] = useState("dashboard");

  return page === "dashboard" ? (
    <Dashboard setPage={setPage} />
  ) : (
    <History setPage={setPage} />
  );
}

export default App;