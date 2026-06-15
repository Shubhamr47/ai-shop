import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "#0F172A",
        color: "white",
      }}
    >
      <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FaRobot color="#A855F7" />
        AI Shop
      </h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <span>Home</span>
        <span>Products</span>
        <span>About</span>
      </div>
    </nav>
  );
}

export default Navbar;