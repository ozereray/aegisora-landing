// ============================================
// AEGISORA — main.js
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initLedger();
  initWaitlistForms();
  initYear();
});

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-toggle");
  const menu = document.querySelector(".mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
    const expanded = menu.classList.contains("open");
    toggle.setAttribute("aria-expanded", String(expanded));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

/* ---------- Signature element: live agent activity ledger ---------- */
function initLedger() {
  const body = document.getElementById("ledgerBody");
  if (!body) return;

  const agents = ["invoice-bot", "support-ai", "data-sync", "sales-copilot", "deploy-agent", "refund-bot"];
  const actions = [
    { text: "send_payment($4,200)", status: "flagged", reason: "dual-approval" },
    { text: "refund_customer($80)", status: "approved", reason: null },
    { text: "export_records(1,204)", status: "blocked", reason: "PII-export" },
    { text: "update_crm_field(status)", status: "approved", reason: null },
    { text: "deploy_to_production(v2.4.1)", status: "flagged", reason: "change-window" },
    { text: "send_email(campaign-118)", status: "approved", reason: null },
    { text: "delete_record(customer_442)", status: "blocked", reason: "retention-policy" },
    { text: "generate_report(Q3-audit)", status: "approved", reason: null },
    { text: "access_database(prod-readonly)", status: "flagged", reason: "off-hours" },
    { text: "close_ticket(#8841)", status: "approved", reason: null },
  ];

  const statusMeta = {
    approved: { label: "APPROVED", className: "badge-approved" },
    flagged: { label: "FLAGGED", className: "badge-flagged" },
    blocked: { label: "BLOCKED", className: "badge-blocked" },
  };

  const maxRows = 7;
  let rows = [];

  function formatTime(d) {
    return d.toTimeString().slice(0, 8);
  }

  function addRow() {
    const agent = agents[Math.floor(Math.random() * agents.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const meta = statusMeta[action.status];
    const time = formatTime(new Date());

    const row = document.createElement("div");
    row.className = "ledger-row";
    row.innerHTML = `
      <span class="ledger-time">${time}</span>
      <span class="ledger-agent">agent:${agent}</span>
      <span class="ledger-action">${action.text}${action.reason ? ` &middot; policy: ${action.reason}` : ""}</span>
      <span class="badge ${meta.className}">${meta.label}</span>
    `;
    body.appendChild(row);
    rows.push(row);

    if (rows.length > maxRows) {
      const old = rows.shift();
      old.style.transition = "opacity 0.4s ease";
      old.style.opacity = "0";
      setTimeout(() => old.remove(), 400);
    }
  }

  // Seed initial rows immediately (staggered)
  for (let i = 0; i < 5; i++) {
    setTimeout(addRow, i * 260);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    setInterval(addRow, 2600);
  }
}

/* ---------- Waitlist form submission ---------- */
function initWaitlistForms() {
  const forms = document.querySelectorAll("[data-waitlist-form]");

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const button = form.querySelector("button[type='submit']");
      const successEl = form.parentElement.querySelector(".form-success");
      const emailInput = form.querySelector("input[type='email']");
      const endpoint = form.getAttribute("action");

      if (!emailInput.value || !emailInput.checkValidity()) {
        emailInput.focus();
        return;
      }

      const originalLabel = button.textContent;
      button.textContent = "Submitting...";
      button.disabled = true;

      try {
        // Formspree-compatible endpoint. Replace the placeholder form ID in the
        // action attribute with your real Formspree form ID (see README.md).
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });

        if (response.ok) {
          form.reset();
          form.style.display = "none";
          if (successEl) successEl.classList.add("show");
        } else {
          button.textContent = "Something went wrong — try again";
          button.disabled = false;
        }
      } catch (err) {
        button.textContent = "Something went wrong — try again";
        button.disabled = false;
      } finally {
        setTimeout(() => {
          if (!successEl || !successEl.classList.contains("show")) {
            button.textContent = originalLabel;
            button.disabled = false;
          }
        }, 2500);
      }
    });
  });
}

function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}
