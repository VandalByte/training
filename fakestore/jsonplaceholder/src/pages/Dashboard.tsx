import NavBar from "../components/NavBar";

const Dashboard = () => {
  // Get user from localStorage to display name
  const storedData = localStorage.getItem("user");
  const user = storedData ? JSON.parse(storedData) : null;

  return (
    <div>
      <NavBar />
      <div style={{ padding: "20px" }}>
        <h1>Welcome to the Dashboard, {user?.username || "User"}!</h1>
        <p>Manage your inventory and store products below.</p>
        <hr />
        
        {/* Your ProductList component will go here */}
      </div>
    </div>
  );
};

export default Dashboard;