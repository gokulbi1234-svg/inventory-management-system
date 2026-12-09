const BASE_URL = "http://localhost:8080/api";

async function handle(response) {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error((data && data.message) || "Request failed.");
  }
  return data;
}

export function getProducts() {
  return fetch(`${BASE_URL}/products`).then(handle);
}

export function addProduct(product) {
  return fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }).then(handle);
}

export function updateProduct(id, product) {
  return fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }).then(handle);
}

export function deleteProduct(id) {
  return fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  }).then(handle);
}

export function completeSale(productId, quantity) {
  return fetch(`${BASE_URL}/sales`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  }).then(handle);
}
