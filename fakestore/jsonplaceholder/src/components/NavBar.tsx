import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user if you want, then redirect
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Alan's Fake Store</div>
      <ul style={styles.navLinks}>
        <li>
          <Link title="Home" to="/dashboard" style={styles.link}>Dashboard</Link>
        </li>
        <li>
          <Link title="Add New" to="/add-product" style={styles.link}>Add Product</Link>
        </li>
        <li>
          <Link title="Show all" to="/products" style={styles.link}>Products</Link>
        </li>
        <li>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#2c3e50",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
    alignItems: "center",
    margin: 0,
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "1rem",
  },
  logoutBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default NavBar;