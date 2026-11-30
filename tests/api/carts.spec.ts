import { test, expect } from '@playwright/test';

const API_URL = (process.env.API_BASE_URL ?? 'https://api.practicesoftwaretesting.com').replace(/\/$/, '');

test('GET products API returns status 200 and valid data', async ({ request }) => {
  // Explicitly pass ?page=1 because the endpoint requires pagination parameters to return 200
  const response = await request.get(`${API_URL}/products?page=1`);

  console.log('Status Code:', response.status());
  expect(response.status()).toBe(200);

  const body = await response.json();

  // Check useful response values, not just that the properties exist.
  expect(typeof body.total).toBe('number');
  expect(body.total).toBeGreaterThan(0);
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  const firstProduct = body.data[0];
  expect(firstProduct.id).toBeTruthy();
  expect(typeof firstProduct.name).toBe('string');
  expect(firstProduct.name.trim().length).toBeGreaterThan(0);
  expect(typeof firstProduct.price).toBe('number');
});

test('POST carts creates a cart, adds a product, and checks response fields', async ({ request }) => {
  // Fetch products inside this test so execution does not depend on another test's state
  const productsRes = await request.get(`${API_URL}/products?page=1`);
  expect(productsRes.status()).toBe(200);
  const productsBody = await productsRes.json();
  expect(Array.isArray(productsBody.data)).toBe(true);
  expect(productsBody.data.length).toBeGreaterThan(0);
  const product = productsBody.data.find(
    (item: { id?: string | number; name?: string; price?: number }) =>
      item.id && typeof item.name === 'string' && item.name.trim().length > 0 && typeof item.price === 'number' && item.in_stock === true
  );
  expect(product, 'Expected at least one product with an id, name, and numeric price').toBeTruthy();
  if (!product?.id) throw new Error('No usable product was returned by the products API');
  const productId = product.id;

  // Create a new cart and verify the returned identifier
  const createCartRes = await request.post(`${API_URL}/carts`);
  expect(createCartRes.status()).toBe(201);
  const cartBody = await createCartRes.json();
  expect(typeof cartBody.id).toBe('string');
  expect(cartBody.id.trim().length).toBeGreaterThan(0);

  const cartId: string = cartBody.id;
  let testError: unknown;

  try {
    // Add the product to the newly created cart and check the response payload
    const addItemRes = await request.post(`${API_URL}/carts/${cartId}`, {
      data: {
        product_id: productId,
        quantity: 1,
      },
    });
    expect(addItemRes.status()).toBe(200);

    // Read the cart back to prove the product and quantity were persisted.
    const cartRes = await request.get(`${API_URL}/carts/${cartId}`);
    expect(cartRes.status()).toBe(200);
    const savedCart = await cartRes.json();
    const items = savedCart.cart_items ?? savedCart.items;
    expect(Array.isArray(items)).toBe(true);
    const savedItem = items.find(
      (item: { product_id?: string | number; quantity?: number }) =>
        String(item.product_id) === String(productId)
    );
    expect(savedItem, 'Expected the selected product to be present in the cart').toBeTruthy();
    if (!savedItem) throw new Error('The selected product was not saved in the cart');
    expect(savedItem.quantity).toBe(1);
  } catch (error) {
    testError = error;
    throw error;
  } finally {
    // Preserve the test's original failure if cleanup also fails.
    try {
      const deleteRes = await request.delete(`${API_URL}/carts/${cartId}`);
      expect([200, 204, 404]).toContain(deleteRes.status());
    } catch (cleanupError) {
      if (!testError) throw cleanupError;
    }
  }
});

test('GET deleted cart returns status 404', async ({ request }) => {
  // Use an ID created by the API so this checks a missing cart, not malformed-ID handling.
  const createRes = await request.post(`${API_URL}/carts`);
  expect(createRes.status()).toBe(201);
  const cartBody = await createRes.json();
  expect(typeof cartBody.id).toBe('string');
  expect(cartBody.id.trim().length).toBeGreaterThan(0);

  const cartId: string = cartBody.id;
  const deleteRes = await request.delete(`${API_URL}/carts/${cartId}`);
  expect([200, 204]).toContain(deleteRes.status());

  const response = await request.get(`${API_URL}/carts/${cartId}`);
  expect(response.status()).toBe(404);
});
