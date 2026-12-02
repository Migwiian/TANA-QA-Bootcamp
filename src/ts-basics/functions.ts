// 03-functions.ts
function calculateTotal(price: number, quantity: number = 1, discountCode?: string): number {
  const subtotal = price * quantity;
  if (discountCode === "SAVE10") {
    return subtotal * 0.9;
  }
  return subtotal;
}

console.log(calculateTotal(25)); // 25 (quantity defaults to 1)
console.log(calculateTotal(25, 3, "SAVE10")); // 67.5
