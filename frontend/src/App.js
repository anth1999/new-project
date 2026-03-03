
import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [role, setRole] = useState("finder");
  const [form, setForm] = useState({});

  const submit = async () => {
    await axios.post("http://localhost:5000/api/job", { role, ...form });
    alert("Submitted successfully");
  };

  return (
    <div className="container">
      <h2>OXYGEN</h2>
      <select onChange={e => setRole(e.target.value)}>
        <option value="finder">Job Finder</option>
        <option value="giver">Job Giver</option>
      </select>

      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} />
      <input placeholder="Location" onChange={e => setForm({...form, location:e.target.value})} />
      <input placeholder="Type of Work / Job" onChange={e => setForm({...form, type:e.target.value})} />
      {role === "giver" && (
        <input placeholder="Amount" onChange={e => setForm({...form, amount:e.target.value})} />
      )}
      <button onClick={submit}>Submit</button>
    </div>
  );
}
