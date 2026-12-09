import { useEffect, useState } from "react";
import { completeSale, getProducts } from "../api";

function Sales() {
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message));
  }, []);

  const selected = products.find((product) => String(product.id) === productId);
  const sellingQuantity = Number(quantity);
  const total =
    selected && quantity !== "" && sellingQuantity > 0
      ? (Number(selected.price) * sellingQuantity).toFixed(2)
      : "0.00";

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!selected) {
      setError("Please select a product.");
      return;
    }
    if (quantity === "" || sellingQuantity <= 0) {
      setError("Selling quantity must be greater than 0.");
      return;
    }
    if (sellingQuantity > selected.quantity) {
      setError(`Not enough stock. Available quantity is ${selected.quantity}.`);
      return;
    }

    try {
      const sale = await completeSale(selected.id, sellingQuantity);
      const updated = await getProducts();
      setProducts(updated);
      setQuantity("");
      setMessage(`Sale completed. Total amount: ${Number(sale.totalAmount).toFixed(2)}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Sales</h2>

        <label htmlFor="product">Product</label>
        <select
          id="product"
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
        >
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} (stock: {product.quantity}, price: {Number(product.price).toFixed(2)})
            </option>
          ))}
        </select>

        <label htmlFor="sell-quantity">Selling Quantity</label>
        <input
          id="sell-quantity"
          type="number"
          min="1"
          step="1"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />

        <p className="total">Total Amount: {total}</p>

        <button type="submit">Complete Sale</button>

        {message ? <p className="message">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </form>
    </section>
  );
}

export default Sales;
