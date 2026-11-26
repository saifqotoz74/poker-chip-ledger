const assert = require("assert");
const { settle } = require("./settle");
let r = settle([{ name: "A", buyIn: 20, cashOut: 50 }, { name: "B", buyIn: 20, cashOut: 0 }, { name: "C", buyIn: 20, cashOut: 10 }]);
assert.strictEqual(r.mismatch, 0);
assert.deepStrictEqual(r.payments, [{ from: "B", to: "A", amount: 20 }, { from: "C", to: "A", amount: 10 }]);
r = settle([{ name: "A", buyIn: 10, cashOut: 10.1 }, { name: "B", buyIn: 10, cashOut: 9.9 }]);
assert.deepStrictEqual(r.payments, [{ from: "B", to: "A", amount: 0.1 }]); // no float drift
r = settle([{ name: "A", buyIn: 10, cashOut: 15 }, { name: "B", buyIn: 10, cashOut: 4 }]);
assert.strictEqual(r.mismatch, -1); assert.deepStrictEqual(r.payments, []);
console.log("ok");
