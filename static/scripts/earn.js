/* Earn: works out the commission on Partners from the number of workspaces and their plan.
   CSS can't turn the value of a slider into text. */
{
  const root = document.querySelector("[data-earn-form]");
  const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
  const update = () => {
    const count = Number(root.querySelector('[data-earn="count"]').value);
    const pays = count * Number(root.querySelector('[name="earn-plan"]:checked').value), month = pays * 0.15;
    root.querySelector('[data-earn-out="count"]').textContent = count;
    root.querySelector("[data-earn-month]").textContent = money(month);
    for (const [key, value] of Object.entries({ pays, year: month * 12, three: month * 36 })) root.querySelector(`[data-earn-line="${key}"]`).textContent = money(value);
  };
  root.addEventListener("input", update);
  update();
}
