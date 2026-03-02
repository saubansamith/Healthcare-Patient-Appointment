// src/pages/PatientDetails.js
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Api from "../Services/Api";

function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Api.get(`/users/${id}`).then((res) => {
      setPatient(res.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h2>Patient Details</h2>
      <div className="detail-card">
        <table>
          <tbody>
            <tr>
              <td><strong>Name</strong></td>
              <td>{patient.name}</td>
            </tr>
            <tr>
              <td><strong>Email</strong></td>
              <td>{patient.email}</td>
            </tr>
            <tr>
              <td><strong>Phone</strong></td>
              <td>{patient.phone}</td>
            </tr>
            <tr>
              <td><strong>Website</strong></td>
              <td>{patient.website}</td>
            </tr>
            <tr>
              <td><strong>Address</strong></td>
              <td>
                {patient.address
                  ? `${patient.address.street}, ${patient.address.suite}, ${patient.address.city} - ${patient.address.zipcode}`
                  : "N/A"}
              </td>
            </tr>
            <tr>
              <td><strong>Company</strong></td>
              <td>{patient.company ? patient.company.name : "N/A"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <button className="btn-primary btn-back" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default PatientDetails;