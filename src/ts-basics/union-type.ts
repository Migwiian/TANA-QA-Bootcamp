// 06-union-types.ts
function normalizeQuantity(input: number | string | null | undefined): number {
  if (typeof input === "number") {
    return input;
  }
  if (typeof input === "string") {
    const parsed = Number(input);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

console.log(normalizeQuantity(3), normalizeQuantity("2"), normalizeQuantity(null));
