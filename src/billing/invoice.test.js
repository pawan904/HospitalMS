import test from "node:test";
import assert from "node:assert/strict";
import { calculateInvoiceTotal } from "./invoice.js";

test("calculates consultation, medicine and tax components", () => {
  assert.deepEqual(calculateInvoiceTotal({
    consultationFee: 500,
    medicineItems: [{ unitPrice: 99.99, quantity: 2 }],
    serviceCharges: 50,
    taxRate: 5
  }), { subtotal: 749.98, tax: 37.5, total: 787.48 });
});

test("handles zero tax without changing the subtotal", () => {
  assert.deepEqual(calculateInvoiceTotal({
    consultationFee: 250,
    medicineItems: [],
    serviceCharges: 0,
    taxRate: 0
  }), { subtotal: 250, tax: 0, total: 250 });
});
