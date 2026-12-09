
import { useEffect, useState } from "react";
import { deleteProduct, getProducts, updateProduct } from "../api";

function ProductView() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    loadProducts().catch((err) => setError(err.message));
  }, []);

  function startEdit(product) {
    setEditing(product.id);
    setName(product.name);
    setPrice(String(product.price));
    setQuantity(String(product.quantity));
    setMessage("");
    setError("");
  }

  function cancelEdit() {
    setEditing(null);
    setName("");
    setPrice("");
    setQuantity("");
    setError("");
  }

  async function handleUpdate(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!name.trim() || price === "" || quantity === "") {
      setError("Please fill in all fields.");
      return;
    }

    try {
      await updateProduct(editing, {
        name: name.trim(),
        price: Number(price),
        quantity: Number(quantity),
      });

      cancelEdit();
      setMessage("Product updated successfully.");
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(product) {
    const ok = window.confirm(`Delete ${product.name}?`);
    if (!ok) return;

    setMessage("");
    setError("");

    try {
      await deleteProduct(product.id);
      setMessage("Product deleted successfully.");
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h2>Products</h2>
        </div>
        <div className="product-count">
          <span>{products.length}</span>
          <small>Total Products</small>
        </div>
      </div>

      {message && <p className="message">{message}</p>}
      {error && <p className="error">{error}</p>}

      <div className="table-container">
        {products.length === 0 ? (
          <p className="empty-state">No products available yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>#{product.id}</td>
                  <td className="product-name">{product.name}</td>
                  <td>₹{Number(product.price).toFixed(2)}</td>
                  <td>{product.quantity}</td>
                  <td className="actions">
                    <button
                      className="edit-button"
                      type="button"
                      onClick={() => startEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => handleDelete(product)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing !== null && (
        <div className="modal-overlay" onClick={cancelEdit}>
          <form
            className="modal-box"
            onSubmit={handleUpdate}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">PRODUCT DETAILS</p>
                <h3>Edit Product</h3>
              </div>
              <button
                type="button"
                className="close-button"
                onClick={cancelEdit}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <label htmlFor="edit-name">Product Name</label>
            <input
              id="edit-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <label htmlFor="edit-price">Price (₹)</label>
            <input
              id="edit-price"
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />

            <label htmlFor="edit-quantity">Quantity</label>
            <input
              id="edit-quantity"
              type="number"
              min="0"
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={cancelEdit}>
                Cancel
              </button>
              <button type="submit" className="primary-button">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default ProductView;
