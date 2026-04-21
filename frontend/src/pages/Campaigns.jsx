import { useEffect, useState } from "react";
import axios from "axios";

function Campaigns() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/campaigns");
    setList(res.data);
  };

  const addCampaign = async () => {
    await axios.post("http://localhost:5000/api/campaigns", {
      name,
      budget: 1000,
      status: "Planned"
    });
    fetchData();
  };

  return (
    <div>
      <h2>Campaigns</h2>

      <input placeholder="Campaign Name" onChange={e => setName(e.target.value)} />
      <button onClick={addCampaign}>Add</button>

      {list.map(c => (
        <div key={c._id}>
          {c.name} - {c.status}
        </div>
      ))}
    </div>
  );
}

export default Campaigns;