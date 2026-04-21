import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Influencers from "./pages/Influencers";
import Campaigns from "./pages/Campaigns";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Influencer Campaign System</h1>

      <button onClick={() => setPage("dashboard")}>Dashboard</button>
      <button onClick={() => setPage("influencers")}>Influencers</button>
      <button onClick={() => setPage("campaigns")}>Campaigns</button>

      {page === "dashboard" && <Dashboard />}
      {page === "influencers" && <Influencers />}
      {page === "campaigns" && <Campaigns />}
    </div>
  );
}

export default App;