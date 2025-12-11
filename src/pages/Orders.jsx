import { useEffect, useState } from "react";
import { getAllOrders, addOrder } from "../services/orderService";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    productName: "",
    amount: 0,
  });

  // Load all orders when page opens
  useEffect(() => {
    getAllOrders().then(data => setOrders(data));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    addOrder(form).then(newOrder => {
      setOrders([...orders, newOrder]);
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Order Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Customer Name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
        /><br />

        <input
          placeholder="Product Name"
          value={form.productName}
          onChange={(e) => setForm({ ...form, productName: e.target.value })}
        /><br />

        <input
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        /><br />

        <button type="submit">Add Order</button>
      </form>

      <h2>All Orders</h2>
      <ul>
        {orders.map(o => (
          <li key={o.id}>
            {o.customerName} bought {o.productName} for ${o.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
