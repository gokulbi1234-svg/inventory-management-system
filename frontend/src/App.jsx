import { NavLink, Route, Routes } from "react-router-dom";
import ProductAdd from "./pages/ProductAdd";
import ProductView from "./pages/ProductView";
import Sales from "./pages/Sales";

function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Inventory</h1>
        <nav>
          <NavLink to="/" end>
            Product Add
          </NavLink>
          <NavLink to="/products">Product View</NavLink>
          <NavLink to="/sales">Sales</NavLink>
        </nav>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<ProductAdd />} />
          <Route path="/products" element={<ProductView />} />
          <Route path="/sales" element={<Sales />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
