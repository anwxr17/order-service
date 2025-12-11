const API_BASE = "http://localhost:8080/orders";

export async function getAllOrders() {
  const res = await fetch(`${API_BASE}/all`);
  return res.json();
}

export async function addOrder(orderData) {
  const res = await fetch(`${API_BASE}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });

  return res.json();
}
