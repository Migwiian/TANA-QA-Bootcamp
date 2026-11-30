// 05-type-aliases.ts
type ApiError = {
  readonly code: number;
  message: string;
  field?: string;
};

const validationErr: ApiError = {
  code: 422,
  message: "Quantity must be greater than 0",
  field: "quantity",
};

console.log(validationErr);
