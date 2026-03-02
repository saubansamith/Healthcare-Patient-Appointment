// src/pages/Dashboard.js
import { useEffect, useState } from "react";
import api from "../Services/Api";

function Dashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/users").then((res) => setPatients(res.data));
  }, []);

  return (
    <div>
      <h2>Patient Appointments</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;