// Settle-up logic for a home poker/blackjack game played with chips.
// players: [{name, buyIn, cashOut}] in money units. Returns net per player and
// the minimum-ish list of payments (greedy: largest debtor pays largest creditor).
function settle(players) {
  const cents = (x) => Math.round(Number(x) * 100);
  const net = players.map((p) => ({ name: p.name, net: cents(p.cashOut) - cents(p.buyIn) }));
  const total = net.reduce((s, p) => s + p.net, 0);
  const result = { net: net.map((p) => ({ name: p.name, net: p.net / 100 })), payments: [], mismatch: total / 100 };
  if (total !== 0) return result; // chips and money do not match; caller shows the gap
  const debt = net.filter((p) => p.net < 0).map((p) => ({ name: p.name, amt: -p.net })).sort((a, b) => b.amt - a.amt);
  const cred = net.filter((p) => p.net > 0).map((p) => ({ name: p.name, amt: p.net })).sort((a, b) => b.amt - a.amt);
  let i = 0, j = 0;
  while (i < debt.length && j < cred.length) {
    const pay = Math.min(debt[i].amt, cred[j].amt);
    result.payments.push({ from: debt[i].name, to: cred[j].name, amount: pay / 100 });
    debt[i].amt -= pay; cred[j].amt -= pay;
    if (debt[i].amt === 0) i++;
    if (cred[j].amt === 0) j++;
  }
  return result;
}
if (typeof module !== "undefined") module.exports = { settle };
