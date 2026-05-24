import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const agent = {
  id: "sap_demo_agent_7xQ9",
  name: "Ace Signal Scout",
  wallet: "Demo9k8xM1pQa4zSolA",
  category: "Ace Data Cloud Usage",
  topic: "Solana AI agents",
};

const tools = [
  {
    id: "synapse-sentinel",
    name: "Synapse Sentinel",
    provider: "OOBE Protocol",
    type: "verification",
    priceSol: 0.002,
  },
  {
    id: "ace-market-search",
    name: "Ace Market Search API",
    provider: "Ace Data Cloud",
    type: "search",
    priceSol: 0.003,
  },
  {
    id: "ace-llm-summarizer",
    name: "Ace LLM Summarizer",
    provider: "Ace Data Cloud",
    type: "summarization",
    priceSol: 0.004,
  },
  {
    id: "ace-risk-classifier",
    name: "Ace Risk Classifier",
    provider: "Ace Data Cloud",
    type: "classification",
    priceSol: 0.003,
  },
];

function createTx(prefix) {
  return `${prefix}_${nanoid(18)}`;
}

function x402Payment(service, amountSol) {
  return {
    protocol: "x402",
    facilitator: "AceDataCloud dummy facilitator",
    service,
    amountSol,
    status: "settled",
    txHash: createTx("x402_dummy_tx"),
    timestamp: new Date().toISOString(),
  };
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "ace-signal-scout-backend" });
});

app.get("/api/agent", (req, res) => {
  res.json(agent);
});

app.get("/api/tools", async (req, res) => {
  await sleep(350);
  res.json({ source: "SAP dummy registry", tools });
});

app.post("/api/workflow/run", async (req, res) => {
  const topic = req.body?.topic || agent.topic;
  const logs = [];
  const payments = [];

  logs.push({ step: "trigger", status: "done", message: `Autonomous trigger started for topic: ${topic}`, tx: createTx("trigger") });
  await sleep(250);

  logs.push({ step: "sap_discovery", status: "done", message: "Discovered Synapse Sentinel and 3 Ace Data Cloud tools via SAP", tx: createTx("sap_discovery") });
  await sleep(250);

  const sentinelPayment = x402Payment("Synapse Sentinel", 0.002);
  payments.push(sentinelPayment);
  logs.push({ step: "sentinel", status: "done", message: "Synapse Sentinel verified agent workflow", tx: sentinelPayment.txHash });
  await sleep(250);

  const signals = [
    "Rising interest in Solana autonomous agent infrastructure.",
    "x402 payments are useful for agent-to-service microtransactions.",
    "SAP discovery helps agents choose tools without manual input.",
    "Judges value real workflow logs, payment receipts, and non-spam usage.",
  ];
  const searchPayment = x402Payment("Ace Market Search API", 0.003);
  payments.push(searchPayment);
  logs.push({ step: "ace_search", status: "done", message: "Ace Market Search returned 4 dummy signals", tx: searchPayment.txHash });
  await sleep(250);

  const summary = "Solana AI agents are gaining attention around tool discovery, autonomous execution, and x402 payment settlement.";
  const summarizePayment = x402Payment("Ace LLM Summarizer", 0.004);
  payments.push(summarizePayment);
  logs.push({ step: "ace_summarizer", status: "done", message: "Ace LLM Summarizer generated intelligence summary", tx: summarizePayment.txHash });
  await sleep(250);

  const classification = { opportunity: "Medium to High", risk: "Low to Medium", confidence: 0.87 };
  const classifyPayment = x402Payment("Ace Risk Classifier", 0.003);
  payments.push(classifyPayment);
  logs.push({ step: "ace_classifier", status: "done", message: "Ace Risk Classifier completed opportunity/risk classification", tx: classifyPayment.txHash });
  await sleep(250);

  const totalSpendSol = payments.reduce((sum, item) => sum + item.amountSol, 0).toFixed(3);
  const report = {
    id: createTx("report"),
    topic,
    agent,
    summary,
    signals,
    classification,
    totalSpendSol,
    paymentCount: payments.length,
    generatedAt: new Date().toISOString(),
  };

  logs.push({ step: "report", status: "done", message: "Final report generated with dummy receipts", tx: report.id });

  res.json({ agent, selectedTools: tools, logs, payments, report });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
