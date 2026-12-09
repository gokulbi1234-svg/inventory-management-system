import { useState } from "react";
import { addProduct } from "../api";

function ProductAdd() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!name.trim() || price === "" || quantity === "") {
      setError("Please fill in product name, price, and quantity.");
      return;
    }

    try {
      await addProduct({
        name: name.trim(),
        price: Number(price),
        quantity: Number(quantity),
      });
      setName("");
      setPrice("");
      setQuantity("");
      setMessage("Product saved.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Product Add</h2>

        <label htmlFor="name">Product Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label htmlFor="price">Price</label>
        <input
          id="price"
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />

        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          type="number"
          min="0"
          step="1"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />

        <button type="submit">Add Product</button>

        {message ? <p className="message">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </form>
    </section>
  );
}

export default ProductAdd;
