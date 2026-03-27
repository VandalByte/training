import { useEffect, useState } from "react";
import axios from "axios";
import NavBar from "../components/NavBar";

// Define the interface based on the API response
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div style={{ padding: "20px" }}>Loading products...</div>;

  return (
    <div>
      <NavBar />
      <div style={{ padding: "20px" }}>
        <h1>Product Inventory</h1>
        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              <img src={product.image} alt={product.title} style={styles.image} />
              <div style={styles.content}>
                <h3 style={styles.title}>{product.title}</h3>
                <p style={styles.category}>{product.category}</p>
                <p style={styles.price}>Rs {product.price.toFixed(2)}</p>
                <button style={styles.button}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Simple CSS-in-JS styling
const styles: { [key: string]: React.CSSProperties } = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "contain",
    padding: "10px",
    backgroundColor: "#fff",
  },
  content: {
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
  },
  title: {
    fontSize: "1rem",
    margin: "0 0 10px 0",
    height: "2.4em",
    overflow: "hidden",
  },
  category: {
    color: "#777",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    marginBottom: "10px",
  },
  price: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: "15px",
  },
  button: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "auto",
  },
};

export default ProductList;