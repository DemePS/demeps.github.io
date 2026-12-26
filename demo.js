// Scripted approval demo: the agent proposes one row at a time, the visitor decides.
{
  const data = [
    { cells: ["12/09/2026", "6061", "Énergie Plus", "312.50", ""],
      text: "Row 1, from invoice 2026-09-7781. Account 6061 comes from your chart of accounts." },
    { cells: ["12/09/2026", "44566", "Deductible VAT", "55.51", ""],
      text: "Row 2, the VAT on the same invoice. It goes to its own account." },
    { cells: ["12/09/2026", "401", "Énergie Plus", "", "368.01"],
      text: "Row 3, the total owed to the supplier. Debit and credit now balance." },
    { cells: ["07/10/2026", "?", "15-inch laptop", "1,450.00", ""],
      text: "Row 4: should this laptop be a fixed asset or an expense? I won't guess.",
      choices: [["2183", "Fixed asset (2183)"], ["6063", "Expense (6063)"]] },
  ];
  const $ = id => document.getElementById(id);
  let state, step;

  const button = (label, main, act) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = main ? "btn main" : "btn";
    b.textContent = t(label);
    b.onclick = () => { act(); draw(); $("ask").querySelector("button").focus({ preventScroll: true }); };
    return b;
  };
  const decide = (ok, account) => { state[step++] = { ok, account }; };
  const reset = () => { state = []; step = 0; };

  function draw() {
    $("rows").replaceChildren(...data.map((d, i) => {
      const tr = document.createElement("tr");
      tr.className = i > step ? "wait" : i === step ? "now" : state[i].ok ? "" : "no";
      d.cells.forEach((c, k) => {
        const td = document.createElement("td");
        td.className = k > 2 ? "n" : "";
        td.textContent = i > step ? "\u00a0" : k === 1 && state[i]?.account || t(c);
        tr.append(td);
      });
      return tr;
    }));

    const saved = state.filter(s => s.ok).length;
    $("count").textContent = t("{n} of {total} rows saved").replace("{n}", saved).replace("{total}", data.length);

    const d = data[step], msg = document.createElement("div"), row = document.createElement("div");
    row.className = "row";
    if (d) {
      msg.textContent = t(d.text);
      if (d.choices) d.choices.forEach(([a, l], i) => row.append(button(l, !i, () => decide(true, a))));
      else row.append(button("Approve", true, () => decide(true)), button("Reject", false, () => decide(false)));
    } else {
      msg.textContent = saved === data.length
        ? t("Done. All four rows are saved, and you approved each one.")
        : t("Done. The rejected rows were never saved.");
      row.append(button("Start again", false, reset));
    }
    $("ask").replaceChildren(msg, row);
  }
  document.addEventListener("lang", draw);
  reset();
  draw();
}
