// src/pages/PerformanceTest.js
import { useState, useEffect } from "react";
import Api from "../Services/Api";

function PerformanceTest() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  const addLog = (msg, type) => {
    setLogs((prev) => [...prev, { msg, type, time: new Date().toLocaleTimeString() }]);
  };

  // Step 1: Normal Function — runs on EVERY render
  const fetchPatients = () => {
    console.log("Normal Function Called");
  };
  fetchPatients();

  // Step 2: useEffect — runs only once
  useEffect(() => {
    console.log("useEffect Called");
    addLog("useEffect Called — runs only ONCE on mount", "success");
  }, []);

  // Step 3: API in useEffect — single call
  useEffect(() => {
    console.log("useEffect API Call — Single call");
    Api.get("/users").then((res) => {
      console.log("API Data:", res.data);
      addLog(`API fetched ${res.data.length} patients — single call via useEffect`, "success");
    });
  }, []);

  return (
    <div className="container">
      <h2>Performance Test</h2>
      <p className="perf-description">
        Open the <strong>browser console (F12)</strong> and click the button below to see the difference between normal function calls vs useEffect.
      </p>

      <div className="counter-box">
        <p className="counter-text">
          Re-render Counter: <strong className="counter-value">{count}</strong>
        </p>
        <button
          className="btn-primary btn-count"
          onClick={() => {
            setCount(count + 1);
            addLog(`Normal Function Called — re-render #${count + 1}`, "warning");
          }}
        >
          Increase Count
        </button>
      </div>

      <div className="step-cards">
        <div className="step-card step-card-wrong">
          <h4>❌ Step 1 — Normal Function</h4>
          <p>
            <code>fetchPatients()</code> called directly inside the component body. Runs on <strong>every re-render</strong>.
          </p>
          <p className="hint">Check console: "Normal Function Called" prints multiple times</p>
        </div>
        <div className="step-card step-card-correct">
          <h4>✅ Step 2 — useEffect</h4>
          <p>
            <code>useEffect(() =&gt; ..., [])</code> with empty dependency array. Runs <strong>only once</strong> on mount.
          </p>
          <p className="hint">Check console: "useEffect Called" prints only once</p>
        </div>
        <div className="step-card step-card-correct">
          <h4>✅ Step 3 — API in useEffect</h4>
          <p>
            <code>axios.get()</code> inside <code>useEffect</code>. Makes a <strong>single API call</strong> instead of calling on every render.
          </p>
          <p className="hint">Correct: single API call via useEffect</p>
        </div>
      </div>

      <h3> Activity Log</h3>
      <div className="activity-log">
        {logs.length === 0 && <p className="log-empty">No logs yet...</p>}
        {logs.map((log, i) => (
          <p
            key={i}
            className={`log-entry ${log.type === "success" ? "log-success" : log.type === "warning" ? "log-warning" : "log-default"
              }`}
          >
            <span className="log-time">[{log.time}]</span> {log.msg}
          </p>
        ))}
      </div>
    </div>
  );
}

export default PerformanceTest;