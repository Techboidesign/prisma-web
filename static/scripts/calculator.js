/* Calculator: turns the kind of app and three sliders on Pricing into a monthly estimate per plan and marks the cheapest.
   CSS can't do the maths across plans. Rates and the work behind one request follow prisma.io/pricing/calculator, December 2026. */
{
  const root = document.querySelector("[data-calculator]");
  const plans = [
    { name: "Free", base: 0, requests: 1, ops: 0.2, storage: 2 },
    { name: "Starter", base: 10, requests: 5, ops: 1, storage: 10, perMillion: 8, perGb: 2 },
    { name: "Pro", base: 49, requests: 20, ops: 10, storage: 50, perMillion: 2, perGb: 1.5 },
    { name: "Business", base: 129, requests: 100, ops: 50, storage: 100, perMillion: 1, perGb: 1 },
  ];
  // One request: seconds it runs at 1 GB, seconds of CPU, GB it sends
  const apps = {
    web: { runs: 0.3, cpu: 0.06, sends: 0.000025, hint: "A request runs 0.3 s at 1 GB, uses 60 ms of CPU and sends 25 KB." },
    agent: { runs: 30, cpu: 3, sends: 0.0005, hint: "A task runs 30 s at 1 GB, uses 3 s of CPU and sends 0.5 MB." },
    files: { runs: 0.3, cpu: 0.03, sends: 0.004, hint: "A request runs 0.3 s at 1 GB, uses 30 ms of CPU and sends 4 MB." },
    none: { runs: 0, cpu: 0, sends: 0, hint: "Only Prisma Postgres. Host your app where you like." },
  };
  const free = { memory: 360, cpu: 4, bandwidth: 10 };
  const field = (key) => root.querySelector(`[data-calc="${key}"]`);
  const input = (key) => Number(field(key).value) / 100;
  const nice = (n) => Number(n.toPrecision(2));
  const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
  const count = (millions) => (millions < 1 ? `${Math.round(millions * 1000)}K` : `${millions}M`);
  const show = (selector, text) => { root.querySelector(selector).textContent = text; };

  const update = () => {
    const kind = root.querySelector('[name="calc-app"]:checked').value, app = apps[kind];
    const requests = nice(0.01 * (20000 ** input("requests"))); // 10K to 200M, in millions
    const ops = nice(0.05 * (4000 ** input("ops"))); // 50K to 200M, in millions
    const storage = nice(500 ** input("storage")); // 1 GB to 500 GB
    const used = kind === "none" ? 0 : requests;
    const memory = (used * 1e6 * app.runs) / 3600, cpu = (used * 1e6 * app.cpu) / 3600, bandwidth = used * 1e6 * app.sends;

    const bills = plans.map((p) => {
      const moreOps = Math.max(0, ops - p.ops), moreGb = Math.max(0, storage - p.storage), moreRequests = Math.max(0, used - p.requests);
      if (!p.perMillion) {
        const over = moreOps || moreGb || moreRequests || memory > free.memory || cpu > free.cpu || bandwidth > free.bandwidth;
        return { total: over ? Infinity : 0, compute: 0, postgres: 0 };
      }
      const compute = moreRequests + memory * 0.006 + cpu * 0.064 + bandwidth * 0.025;
      const postgres = moreOps * p.perMillion + moreGb * p.perGb;
      return { total: p.base + compute + postgres, compute, postgres };
    });
    const best = bills.reduce((low, bill, i) => (bill.total < bills[low].total ? i : low), 0);

    field("requests").disabled = kind === "none";
    show("[data-calc-hint]", app.hint);
    show('[data-calc-out="requests"]', count(requests));
    show('[data-calc-out="ops"]', count(ops));
    show('[data-calc-out="storage"]', `${storage} GB`);
    show("[data-calc-plan]", plans[best].name);
    show("[data-calc-total]", money(bills[best].total));
    show('[data-calc-line="plan"]', money(plans[best].base));
    for (const part of ["compute", "postgres"]) {
      const cost = bills[best][part];
      show(`[data-calc-line="${part}"]`, cost === 0 ? "Included" : cost < 1 ? "Under $1" : money(cost));
    }
    root.querySelectorAll("[data-calc-option]").forEach((row, i) => {
      row.classList.toggle("is-best", i === best);
      row.querySelector("[data-calc-price]").textContent = bills[i].total === Infinity ? "Over the limit" : money(bills[i].total);
    });
  };

  root.addEventListener("input", update);
  update();
}
