/**
 * Calculate invoice totals using integer paise to avoid floating point drift.
 * Amount inputs are rupees; output is returned in rupees rounded to 2 decimals.
 */
const toPaise = (rupees) => Math.round(Number(rupees) * 100);

export function calculateInvoiceTotal({ consultationFee = 0, medicineItems = [], serviceCharges = 0, taxRate = 0 }) {
  if (!Number.isFinite(taxRate) || taxRate < 0) {
    throw new Error("Tax rate must be a non-negative number.");
  }
  const medicinePaise = medicineItems.reduce((sum, item) => {
    if (!Number.isFinite(item.quantity) || item.quantity < 0) {
      throw new Error("Medicine quantity must be non-negative.");
    }
    return sum + toPaise(item.unitPrice) * item.quantity;
  }, 0);
  const subtotalPaise = toPaise(consultationFee) + medicinePaise + toPaise(serviceCharges);
  const taxPaise = Math.round(subtotalPaise * taxRate / 100);
  return {
    subtotal: subtotalPaise / 100,
    tax: taxPaise / 100,
    total: (subtotalPaise + taxPaise) / 100
  };
}
