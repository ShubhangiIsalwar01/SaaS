const TENANT_DATA = {
  "7d": {
    summary: { rev: "$36,800", cost: "$10,640", margin: "71.1%", alert: "1 tenant below 45%" },
    tenants: [
      {
        id: "vellum",
        name: "Vellum Health",
        plan: "Enterprise · 420 seats",
        rev: 3550,
        cost: 2435,
        margin: 31.4,
        status: "danger",
        badge: "31.4% · Alert",
        split: { compute: 22, ai: 71, db: 7 },
        endpoints: [
          { route: "POST /v1/extract-pdf", unit: "$0.142 / call", total: "$1,735" },
          { route: "POST /v1/triage-note", unit: "$0.038 / call", total: "$490" }
        ],
        finding: "Retry loop in commit 8f31c2a multiplied Anthropic token spend by 4.2x over the last 7 days.",
        isAlert: true
      },
      {
        id: "northstar",
        name: "Northstar Freight",
        plan: "Enterprise · 610 seats",
        rev: 4500,
        cost: 855,
        margin: 81.0,
        status: "good",
        badge: "81.0%",
        split: { compute: 48, ai: 29, db: 23 },
        endpoints: [
          { route: "POST /v2/route-quote", unit: "$0.009 / call", total: "$480" },
          { route: "GET /v2/manifest-sync", unit: "$0.002 / call", total: "$215" }
        ],
        finding: "Prompt caching on manifests cut AI token cost by 34% since last Monday.",
        isAlert: false
      },
      {
        id: "bramble",
        name: "Bramble Legal",
        plan: "Scale · 190 seats",
        rev: 3125,
        cost: 728,
        margin: 76.7,
        status: "good",
        badge: "76.7%",
        split: { compute: 38, ai: 44, db: 18 },
        endpoints: [
          { route: "POST /v1/clause-diff", unit: "$0.021 / call", total: "$410" },
          { route: "POST /v1/export-bundle", unit: "$0.011 / call", total: "$195" }
        ],
        finding: "Healthy margin across all queues; RDS read-replica utilization sits at 31%.",
        isAlert: false
      },
      {
        id: "kiteworks",
        name: "Kiteworks AI",
        plan: "Growth · 95 seats",
        rev: 2450,
        cost: 1029,
        margin: 58.0,
        status: "warn",
        badge: "58.0% · Watch",
        split: { compute: 54, ai: 36, db: 10 },
        endpoints: [
          { route: "POST /v1/batch-embed", unit: "$0.052 / call", total: "$690" },
          { route: "GET /v1/vector-search", unit: "$0.004 / call", total: "$220" }
        ],
        finding: "Nightly batch embeddings are spiking GPU spot nodes between 01:00–03:00 UTC.",
        isAlert: false
      }
    ]
  },
  "30d": {
    summary: { rev: "$148,400", cost: "$41,850", margin: "71.8%", alert: "1 tenant below 45%" },
    tenants: [
      {
        id: "vellum",
        name: "Vellum Health",
        plan: "Enterprise · 420 seats",
        rev: 14200,
        cost: 9740,
        margin: 31.4,
        status: "danger",
        badge: "31.4% · Alert",
        split: { compute: 22, ai: 71, db: 7 },
        endpoints: [
          { route: "POST /v1/extract-pdf", unit: "$0.142 / call", total: "$6,940" },
          { route: "POST /v1/triage-note", unit: "$0.038 / call", total: "$1,960" }
        ],
        finding: "v4.12 PDF worker retry loop spiked Anthropic + ECS spend by +$6,890 this billing cycle.",
        isAlert: true
      },
      {
        id: "northstar",
        name: "Northstar Freight",
        plan: "Enterprise · 610 seats",
        rev: 18000,
        cost: 3420,
        margin: 81.0,
        status: "good",
        badge: "81.0%",
        split: { compute: 48, ai: 29, db: 23 },
        endpoints: [
          { route: "POST /v2/route-quote", unit: "$0.009 / call", total: "$1,920" },
          { route: "GET /v2/manifest-sync", unit: "$0.002 / call", total: "$860" }
        ],
        finding: "Recovered +11 margin points after capping PDF dead-letter retries and caching lane rules.",
        isAlert: false
      },
      {
        id: "bramble",
        name: "Bramble Legal",
        plan: "Scale · 190 seats",
        rev: 12500,
        cost: 2910,
        margin: 76.7,
        status: "good",
        badge: "76.7%",
        split: { compute: 38, ai: 44, db: 18 },
        endpoints: [
          { route: "POST /v1/clause-diff", unit: "$0.021 / call", total: "$1,640" },
          { route: "POST /v1/export-bundle", unit: "$0.011 / call", total: "$780" }
        ],
        finding: "Unit cost per contract review decreased 14% after moving summary steps to Haiku.",
        isAlert: false
      },
      {
        id: "kiteworks",
        name: "Kiteworks AI",
        plan: "Growth · 95 seats",
        rev: 9800,
        cost: 4116,
        margin: 58.0,
        status: "warn",
        badge: "58.0% · Watch",
        split: { compute: 54, ai: 36, db: 10 },
        endpoints: [
          { route: "POST /v1/batch-embed", unit: "$0.052 / call", total: "$2,760" },
          { route: "GET /v1/vector-search", unit: "$0.004 / call", total: "$880" }
        ],
        finding: "Batch embedding volume up 2.4x; approaching the 55% renewal margin floor.",
        isAlert: false
      }
    ]
  },
  "90d": {
    summary: { rev: "$436,200", cost: "$114,720", margin: "73.7%", alert: "1 tenant below 45%" },
    tenants: [
      {
        id: "vellum",
        name: "Vellum Health",
        plan: "Enterprise · 420 seats",
        rev: 42600,
        cost: 24810,
        margin: 41.8,
        status: "danger",
        badge: "41.8% · Alert",
        split: { compute: 25, ai: 67, db: 8 },
        endpoints: [
          { route: "POST /v1/extract-pdf", unit: "$0.118 / call", total: "$16,900" },
          { route: "POST /v1/triage-note", unit: "$0.036 / call", total: "$5,410" }
        ],
        finding: "Margin held at 78% for 60 days before dropping sharply on Nov 18 following v4.12 release.",
        isAlert: true
      },
      {
        id: "northstar",
        name: "Northstar Freight",
        plan: "Enterprise · 610 seats",
        rev: 54000,
        cost: 11340,
        margin: 79.0,
        status: "good",
        badge: "79.0%",
        split: { compute: 46, ai: 31, db: 23 },
        endpoints: [
          { route: "POST /v2/route-quote", unit: "$0.010 / call", total: "$6,120" },
          { route: "GET /v2/manifest-sync", unit: "$0.002 / call", total: "$2,680" }
        ],
        finding: "Steady upward margin trend (+9.4 pts quarter-over-quarter) after queue optimization.",
        isAlert: false
      },
      {
        id: "bramble",
        name: "Bramble Legal",
        plan: "Scale · 190 seats",
        rev: 37500,
        cost: 8925,
        margin: 76.2,
        status: "good",
        badge: "76.2%",
        split: { compute: 39, ai: 42, db: 19 },
        endpoints: [
          { route: "POST /v1/clause-diff", unit: "$0.022 / call", total: "$4,920" },
          { route: "POST /v1/export-bundle", unit: "$0.011 / call", total: "$2,340" }
        ],
        finding: "Zero margin anomalies over the past 90 days.",
        isAlert: false
      },
      {
        id: "kiteworks",
        name: "Kiteworks AI",
        plan: "Growth · 95 seats",
        rev: 29400,
        cost: 11172,
        margin: 62.0,
        status: "warn",
        badge: "62.0% · Watch",
        split: { compute: 51, ai: 38, db: 11 },
        endpoints: [
          { route: "POST /v1/batch-embed", unit: "$0.048 / call", total: "$7,420" },
          { route: "GET /v1/vector-search", unit: "$0.004 / call", total: "$2,510" }
        ],
        finding: "Compute share rising steadily with document index growth; candidate for usage add-on.",
        isAlert: false
      }
    ]
  }
};

let currentRange = "30d";
let selectedTenantId = "vellum";

function formatUSD(num) {
  return "$" + Math.round(num).toLocaleString("en-US");
}

function renderHeroLedger() {
  const dataset = TENANT_DATA[currentRange];
  document.getElementById("hero-kpi-rev").textContent = dataset.summary.rev;
  document.getElementById("hero-kpi-cost").textContent = dataset.summary.cost;
  document.getElementById("hero-kpi-margin").textContent = dataset.summary.margin;
  document.getElementById("hero-kpi-alert").textContent = dataset.summary.alert;

  const listEl = document.getElementById("hero-tenant-list");
  listEl.innerHTML = "";

  dataset.tenants.forEach((tenant) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ledger-row" + (tenant.id === selectedTenantId ? " is-selected" : "");
    btn.setAttribute("role", "listitem");
    btn.innerHTML = `
      <div>
        <span class="tenant-name">${tenant.name}</span>
        <span class="tenant-plan">${tenant.plan}</span>
      </div>
      <div class="cell-num mono">
        ${formatUSD(tenant.rev)}
        <span class="cell-sub">revenue</span>
      </div>
      <div class="cell-num mono">
        ${formatUSD(tenant.cost)}
        <span class="cell-sub">infra + AI</span>
      </div>
      <div>
        <span class="margin-pill ${tenant.status} mono">${tenant.badge}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      selectedTenantId = tenant.id;
      renderHeroLedger();
    });
    listEl.appendChild(btn);
  });

  const active = dataset.tenants.find((t) => t.id === selectedTenantId) || dataset.tenants[0];
  const inspectorEl = document.getElementById("hero-inspector");
  inspectorEl.innerHTML = `
    <div class="inspector-head">
      <div>
        <h3>${active.name}</h3>
        <span class="tenant-plan">${active.plan} &middot; ${currentRange} window</span>
      </div>
      <span class="margin-pill ${active.status} mono">${active.margin.toFixed(1)}% margin</span>
    </div>

    <div class="inspector-split">
      <div class="split-bar" aria-label="Cost distribution">
        <div class="split-seg-compute" style="width:${active.split.compute}%"></div>
        <div class="split-seg-ai" style="width:${active.split.ai}%"></div>
        <div class="split-seg-db" style="width:${active.split.db}%"></div>
      </div>
      <div class="split-legend mono">
        <span><i class="legend-dot" style="background:var(--ink)"></i>Compute ${active.split.compute}%</span>
        <span><i class="legend-dot" style="background:var(--accent)"></i>AI Tokens ${active.split.ai}%</span>
        <span><i class="legend-dot" style="background:#8c887d"></i>DB/Net ${active.split.db}%</span>
      </div>
    </div>

    <div class="inspector-endpoints">
      <span class="panel-hint mono">TOP COST-DRIVING ENDPOINTS</span>
      ${active.endpoints
        .map(
          (ep) => `
        <div class="endpoint-item mono">
          <span>${ep.route}</span>
          <span>${ep.unit} &middot; <strong>${ep.total}</strong></span>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="inspector-finding ${active.isAlert ? "is-alert" : ""}">
      <strong>${active.isAlert ? "Margin Anomaly:" : "Telemetry Note:"}</strong> ${active.finding}
    </div>
  `;
}

document.querySelectorAll(".range-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".range-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentRange = btn.dataset.range;
    renderHeroLedger();
  });
});

// Demo Tabs
document.querySelectorAll(".demo-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll(".demo-tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");

    document.querySelectorAll(".demo-panel").forEach((panel) => {
      const match = panel.id === `panel-${target}`;
      panel.classList.toggle("is-active", match);
      panel.hidden = !match;
    });
  });
});

// Demo 1: Simulate Fix Toggle
let fixSimulated = false;
const simBtn = document.getElementById("simulate-fix-btn");
simBtn.addEventListener("click", () => {
  fixSimulated = !fixSimulated;
  const culprit = document.getElementById("trace-culprit-node");
  const retryMeta = document.getElementById("trace-retry-meta");
  const llmCost = document.getElementById("trace-llm-cost");
  const ecsCost = document.getElementById("trace-ecs-cost");
  const llmBar = document.getElementById("trace-llm-bar");
  const ecsBar = document.getElementById("trace-ecs-bar");
  const marginDisplay = document.getElementById("trace-margin-display");
  const statusText = document.getElementById("trace-status-text");
  const totalCost = document.getElementById("trace-total-cost");
  const grossProfit = document.getElementById("trace-gross-profit");
  const annualImpact = document.getElementById("trace-annual-impact");

  if (fixSimulated) {
    simBtn.textContent = "Reset to regression state";
    culprit.classList.remove("is-culprit");
    culprit.classList.add("is-resolved");
    retryMeta.textContent = "Capped at 2 retries (patch)";
    llmCost.textContent = "$1,620 / mo";
    ecsCost.textContent = "$710 / mo";
    llmBar.style.width = "22%";
    ecsBar.style.width = "16%";
    marginDisplay.textContent = "79.2%";
    marginDisplay.classList.add("is-healthy");
    statusText.innerHTML = "Simulated patch restores Vellum Health above your <strong>70% margin target</strong>.";
    totalCost.textContent = "$2,950";
    grossProfit.textContent = "$11,250";
    annualImpact.textContent = "+$81,480 / yr saved";
  } else {
    simBtn.textContent = "Simulate fix: Cap retries at 2";
    culprit.classList.add("is-culprit");
    culprit.classList.remove("is-resolved");
    retryMeta.textContent = "Unbounded 9x LLM retry";
    llmCost.textContent = "$6,940 / mo";
    ecsCost.textContent = "$2,180 / mo";
    llmBar.style.width = "82%";
    ecsBar.style.width = "44%";
    marginDisplay.textContent = "31.4%";
    marginDisplay.classList.remove("is-healthy");
    statusText.innerHTML = "Gross margin on Vellum Health is <strong>46.6 pts below target</strong> due to retry amplification on malformed scans.";
    totalCost.textContent = "$9,740";
    grossProfit.textContent = "$4,460";
    annualImpact.textContent = "-$81,600 / yr";
  }
});

// Demo 2: Shared Cluster Splitter
let splitRule = "telemetry";
let batchMultiplier = 2.4;

function renderClusterSplit() {
  const clusterTotal = 32000;
  let weights;
  if (splitRule === "even") {
    weights = [
      { name: "Northstar Freight", w: 1 },
      { name: "Vellum Health", w: 1 },
      { name: "Bramble Legal", w: 1 },
      { name: "Kiteworks AI", w: 1 }
    ];
  } else if (splitRule === "requests") {
    weights = [
      { name: "Northstar Freight", w: 34 },
      { name: "Vellum Health", w: 28 },
      { name: "Bramble Legal", w: 18 },
      { name: "Kiteworks AI", w: 14 * batchMultiplier }
    ];
  } else {
    weights = [
      { name: "Northstar Freight", w: 22 },
      { name: "Vellum Health", w: 36 },
      { name: "Bramble Legal", w: 16 },
      { name: "Kiteworks AI", w: 22 * batchMultiplier }
    ];
  }

  const totalWeight = weights.reduce((sum, item) => sum + item.w, 0);
  const resultsEl = document.getElementById("split-results");
  resultsEl.innerHTML = weights
    .map((item) => {
      const pct = (item.w / totalWeight) * 100;
      const dollars = (item.w / totalWeight) * clusterTotal;
      return `
        <div class="split-row">
          <div class="split-row-top">
            <strong>${item.name}</strong>
            <span class="mono">${formatUSD(dollars)} (${pct.toFixed(1)}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${item.name === "Kiteworks AI" ? "accent" : "dark"}" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

document.querySelectorAll(".rule-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".rule-pill").forEach((p) => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    splitRule = pill.dataset.rule;
    renderClusterSplit();
  });
});

document.getElementById("batch-slider").addEventListener("input", (e) => {
  batchMultiplier = parseFloat(e.target.value);
  document.getElementById("batch-slider-val").textContent = `${batchMultiplier.toFixed(1)}x baseline`;
  renderClusterSplit();
});

// Demo 3: Margin Guardrails
const guardrailSet = [
  { name: "Northstar Freight", margin: 81.0, delta: "+1.8 pts" },
  { name: "Bramble Legal", margin: 76.7, delta: "+0.4 pts" },
  { name: "Kiteworks AI", margin: 58.0, delta: "-9.2 pts" },
  { name: "Vellum Health", margin: 31.4, delta: "-46.6 pts" }
];

function renderGuardrails(floor) {
  document.getElementById("floor-slider-val").textContent = `${floor}%`;
  const listEl = document.getElementById("guardrail-tenants");
  const breached = guardrailSet.filter((t) => t.margin < floor);

  listEl.innerHTML = guardrailSet
    .map(
      (t) => `
      <div class="g-tenant ${t.margin < floor ? "is-breach" : ""}">
        <span>${t.name}</span>
        <strong>${t.margin.toFixed(1)}%</strong>
      </div>
    `
    )
    .join("");

  const slackEl = document.getElementById("slack-card");
  if (breached.length === 0) {
    slackEl.innerHTML = `
      <strong>All active tenants meet the ${floor}% floor.</strong><br/>
      No alerts triggered in #finops-margin-alerts.
    `;
  } else {
    const worst = breached[breached.length - 1];
    slackEl.innerHTML = `
      <strong>Margin Floor Breach (&lt; ${floor}%) &mdash; ${breached.length} tenant${breached.length > 1 ? "s" : ""}</strong><br/>
      Primary driver: <strong>${worst.name}</strong> at <span class="mono">${worst.margin.toFixed(1)}%</span> (${worst.delta} vs 30d avg).<br/>
      Culprit: <span class="mono">POST /v1/extract-pdf</span> &middot; Owner: <span class="mono">@infra-oncall</span>
    `;
  }
}

document.getElementById("floor-slider").addEventListener("input", (e) => {
  renderGuardrails(parseInt(e.target.value, 10));
});

// Pricing Billing Toggle
document.querySelectorAll(".bill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bill-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const mode = btn.dataset.billing;
    document.querySelectorAll(".price-amount strong").forEach((el) => {
      el.textContent = el.dataset[mode];
    });
  });
});

// Closing CTA Form
let selectedStack = "AWS + OpenAI";
document.querySelectorAll(".stack-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".stack-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    selectedStack = btn.dataset.stack;
  });
});

document.getElementById("onboarding-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("work-email").value.trim();
  const feedback = document.getElementById("form-feedback");
  if (!email) return;
  feedback.classList.add("is-success");
  feedback.textContent = `Audit link queued for ${email} (${selectedStack}). Next: npx @cairn/agent init --read-only`;
});

// Initialize views
renderHeroLedger();
renderClusterSplit();
renderGuardrails(70);
