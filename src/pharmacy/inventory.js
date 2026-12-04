/**
 * Pure inventory operations. Persist the returned medicine record in the API layer.
 */
export function receiveStock(medicine, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Stock quantity must be a positive integer.");
  }
  return { ...medicine, stock: medicine.stock + quantity };
}

export function dispenseMedicine(medicine, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Dispense quantity must be a positive integer.");
  }
  if (medicine.stock < quantity) {
    throw new Error("Insufficient medicine stock.");
  }
  return { ...medicine, stock: medicine.stock - quantity };
}

export function isLowStock(medicine, threshold = 10) {
  return medicine.stock <= threshold;
}
