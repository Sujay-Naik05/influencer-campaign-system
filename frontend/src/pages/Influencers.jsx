import { useEffect, useState } from "react";
import axios from "axios";

function Influencers() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    handle: "",
    category: "",
    followers: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/influencers");
    setList(res.data);
  };

  const addInfluencer = async () => {
    await axios.post("http://localhost:5000/api/influencers", form);
    fetchData();
  };

  return (
    <div>
      <h2>Influencers</h2>

      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Handle" onChange={e => setForm({...form, handle: e.target.value})}/>
      <input placeholder="Category" onChange={e => setForm({...form, category: e.target.value})}/>
      <input placeholder="Followers" onChange={e => setForm({...form, followers: e.target.value})}/>

      <button onClick={addInfluencer}>Add</button>

      {list.map(i => (
        <div key={i._id}>
          {i.name} - {i.handle}
        </div>
      ))}
    </div>
  );
}

export default Influencers;