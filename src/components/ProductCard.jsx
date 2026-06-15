function ProductCard({ product }) {
  return (
    <div
      style={{
        background: "#111827",
        padding: "20px",
        borderRadius: "16px",
        border: "1px solid #374151",
        transition: "0.3s",
        cursor: "pointer",
        boxShadow: "0 0 15px rgba(168,85,247,0.1)",
      }}
    >
      <div
        style={{
          height: "100px",
          background: "linear-gradient(135deg,#2a2a45,#3a2a55)",
          borderRadius: "12px",
          marginBottom: "15px",
        }}
      ></div>

      <h3>{product.name}</h3>

      <p style={{ color: "#A855F7", fontWeight: "bold" }}>${product.price}</p>

      <span
        style={{
          background: "#2d1b69",
          padding: "4px 10px",
          borderRadius: "20px",
          fontSize: "12px",
        }}
      >
        {product.category}
      </span>

      <p style={{ color: "#9CA3AF", marginTop: "10px" }}>{product.features}</p>

      <p style={{ marginTop: "10px" }}>⭐ {product.rating}</p>
    </div>
  );
}

export default ProductCard;
