import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [infCount, setInfCount] = useState(0);
  const [campCount, setCampCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const inf = await axios.get("http://localhost:5000/api/influencers");
    const camp = await axios.get("http://localhost:5000/api/campaigns");

    setInfCount(inf.data.length);
    setCampCount(camp.data.length);
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total Influencers: {infCount}</p>
      <p>Total Campaigns: {campCount}</p>
    </div>
  );
}

export default Dashboard;