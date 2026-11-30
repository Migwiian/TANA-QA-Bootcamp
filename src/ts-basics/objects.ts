// 04-objects.ts
const cartItem: {
  readonly productId: number;
  name: string;
  quantity?: number; // optional property
} = {
  productId: 101,
  name: "Combination Pliers",
};

console.log(cartItem.productId, cartItem.quantity ?? 1);
