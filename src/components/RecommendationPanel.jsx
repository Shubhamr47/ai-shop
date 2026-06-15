function RecommendationPanel({ recommendations }) {
  return (
    <div
      style={{
        margin: "40px 120px 60px 120px",
        padding: "25px",
        border: "1px solid #6D28D9",
        borderRadius: "20px",
        background: "#111827",
        textAlign: "center",

        minHeight: "100px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "#C084FC" }}>
        ✨ AI Recommendations
      </h2>

      {recommendations.length === 0 ? (
        <p style={{ color: "#9CA3AF" }}>
          Ask AI to get personalized recommendations
        </p>
      ) : (
        recommendations.map((item) => (
          <p
            key={item.id}
            style={{
              color: "white",
              marginTop: "10px",
            }}
          >
            ⭐ {item.name} - ${item.price}
          </p>
        ))
      )}
    </div>
  );
}

export default RecommendationPanel;