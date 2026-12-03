import "./App.css";
import Navbar from "./components/Navbar";
import Product from "./components/Product";

function App() {
  return (
    <div>
      <Navbar />
      <div className="product_container">
        <Product />
        <Product />
        <Product />
      </div>
    </div>
  );
}

export default App;
