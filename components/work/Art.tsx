const money = (n: number) => (n < 0 ? "\u2212" : "") + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: 2 });

const entries: [string, string, number][] = [
  ["01", "Float received", 25000],
  ["02", "Taxi, client visit", -1240],
  ["03", "External drive, 4 TB", -6800],
  ["04", "Advance returned", 500],
  ["05", "Reimbursed, printing", -2150],
];

/** The petty cash idea in one object: every line carries the balance it produced. All figures are invented. */
export function Ledger() {
  const rows = entries.map(([n, what, amount], i) => ({ n, what, amount, balance: entries.slice(0, i + 1).reduce((a, e) => a + e[2], 0) }));
  return (
    <figure className="ledger">
      <table>
        <caption>Petty cash, studio account</caption>
        <thead>
          <tr>
            <th scope="col">Line</th>
            <th scope="col">Entry</th>
            <th scope="col">Amount</th>
            <th scope="col">Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n} data-row>
              <td>{r.n}</td>
              <td>{r.what}</td>
              <td>{money(r.amount)}</td>
              <td>{money(r.balance)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            <td colSpan={2}>Cash counted in the drawer</td>
            <td>{money(rows.at(-1)!.balance)}</td>
          </tr>
        </tfoot>
      </table>
      <figcaption>Illustration with invented figures. The real workspace is private.</figcaption>
    </figure>
  );
}

const stages = ["Plate in", "Matchmove", "Roto", "Paint", "Comp", "Review", "Delivered"];
const shots: { id: string; at: number; done?: boolean; wait?: string }[] = [
  { id: "010", at: 6, done: true },
  { id: "020", at: 5, wait: "With the client" },
  { id: "030", at: 4 },
  { id: "040", at: 2, wait: "Waiting, 3 days" },
  { id: "050", at: 3 },
  { id: "060", at: 1 },
];

/** VFXFlow's idea, drawn: shots travel left to right, and a stopped shot says so. */
export function Pipeline() {
  return (
    <figure className="pipe">
      <div className="pipe-grid" role="img" aria-label="Six shots moving through seven stages, from plate to delivery. Shot 040 has been waiting at roto for three days.">
        <div className="pipe-head ui" aria-hidden>
          {stages.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {shots.map((s) => (
          <div key={s.id} className="pipe-row" aria-hidden>
            <span className="pipe-track" />
            <span className="pipe-done" style={{ width: `${((s.at + 0.5) / stages.length) * 100}%` }} data-track />
            <span className="pipe-shot ui" data-wait={!!s.wait} data-late={s.at > 3} style={{ left: `${((s.at + 0.5) / stages.length) * 100}%` }}>
              {s.id}
              {s.wait && <em>{s.wait}</em>}
            </span>
          </div>
        ))}
      </div>
      <figcaption>Concept drawing. Shots and times are invented.</figcaption>
    </figure>
  );
}

export const Art = ({ kind }: { kind: "ledger" | "pipeline" }) => (kind === "ledger" ? <Ledger /> : <Pipeline />);
