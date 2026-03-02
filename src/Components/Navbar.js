// src/components/Navbar.js
import { Link, useNavigate } from "react-router-dom"; // works like a anchor tag
import { useContext } from "react"; //to access global state from Context API
import { PatientContext } from "../Context/PatientContext";

function Navbar() {
  const { patient, setPatient } = useContext(PatientContext);
  const navigate = useNavigate(); //function to change routes manually

  const handleLogout = () => {
    setPatient(null);
    navigate("/login");
  };

  return (
    <nav>
      <div>
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/patients">Patients</Link> |{" "}
        <Link to="/performance-test">Performance Test</Link> |{" "}
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <span>
        {patient ? `Welcome Patient: ${patient.name}` : "Not logged in"}
      </span>
    </nav>
  );
}

export default Navbar;