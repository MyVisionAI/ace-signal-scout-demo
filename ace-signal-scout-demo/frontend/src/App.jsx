import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Bot, Play, Radar, ShieldCheck, Database, Brain, Coins, FileText } from "lucide-react";
import "./style.css";

const API = "http://localhost:4000/api";

function App() {
  const [agent, setAgent] = useState(null);
  const [tools, setTools] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState("Solana AI agents");

  useEffect(() => {
    fetch(`${API}/agent`).then((r) => r.json()).then(setAgent);
    fetch(`${API}/tools`).then((r) => r.json()).then((d) => setTools(d.tools));
  }, []);

  async function runWorkflow() {
    setLoading(true);
    setResult(null);
    const response = await fetch(`${API}/workflow/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });
    const data = await response.json();
    setResult(data);
    setLoading(false);
  }

  return (
    <main className="page">
      <section className="hero card">
        <div className="titleRow">
          <div className="iconBox"><Bot /></div>
          <div>
            <p className="eyebrow">Autonomous Agent Demo</p>
            <h1>Ace Signal Scout</h1>
          </div>
        </div>
        <p className="description">
          Full-stack dummy demo for SAP discovery, Synapse Sentinel, 3 Ace Data Cloud services, x402 payments, and final report generation.
        </p>
        <div className="grid3">
          <div className="mini"><span>Agent ID</span><b>{agent?.id || "Loading..."}</b></div>
          <div className="mini"><span>Wallet</span><b>{agent?.wallet || "Loading..."}</b></div>
          <div className="mini"><span>Category</span><b>Ace Usage</b></div>
        </div>
        <div className="runBox">
          <input value={topic} onChange={(e) => setTopic(e.target.value)} />
          <button onClick={runWorkflow} disabled={loading}>
            <Play size={18} /> {loading ? "Running..." : "Run Autonomous Workflow"}
          </button>
        </div>
      </section>

      <section className="layout">
        <div className="card">
          <h2><Radar size={20} /> Discovered Tools</h2>
          <div className="list">
            {tools.map((tool) => (
              <div className="item" key={tool.id}>
                <div><b>{tool.name}</b><p>{tool.provider} · {tool.type}</p></div>
                <span>{tool.priceSol} SOL</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2><ShieldCheck size={20} /> Workflow Logs</h2>
          {!result && <p className="muted">Click run to generate dummy execution logs.</p>}
          <div className="list">
            {result?.logs.map((log) => (
              <div className="item" key={log.tx}>
                <div><b>{log.step}</b><p>{log.message}</p><code>{log.tx}</code></div>
                <span className="ok">{log.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {result && (
        <section className="layout">
          <div className="card">
            <h2><Coins size={20} /> x402 Dummy Payments</h2>
            <div className="list">
              {result.payments.map((payment) => (
                <div className="item" key={payment.txHash}>
                  <div><b>{payment.service}</b><p>{payment.facilitator}</p><code>{payment.txHash}</code></div>
                  <span>{payment.amountSol} SOL</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2><FileText size={20} /> Final Report</h2>
            <p><b>Topic:</b> {result.report.topic}</p>
            <p><b>Summary:</b> {result.report.summary}</p>
            <p><b>Opportunity:</b> {result.report.classification.opportunity}</p>
            <p><b>Risk:</b> {result.report.classification.risk}</p>
            <p><b>Total dummy spend:</b> {result.report.totalSpendSol} SOL</p>
            <h3><Database size={18} /> Signals</h3>
            <ul>
              {result.report.signals.map((signal) => <li key={signal}>{signal}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="card footerCard">
        <h2><Brain size={20} /> Demo Claim</h2>
        <p>This app uses dummy data only, but it demonstrates the full bounty flow: trigger → SAP discovery → Sentinel → Ace services → x402 settlement → report.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
