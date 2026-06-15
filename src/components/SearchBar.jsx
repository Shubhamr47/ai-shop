 function SearchBar({ query, setQuery, handleAskAI }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          width: "600px",
          display: "flex",
          background: "#1E293B",
          padding: "10px",
          borderRadius: "20px",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="I want a phone under $500..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: 1,
            padding: "15px",
            border: "none",
            outline: "none",
            background: "transparent",
            color: "white",
            fontSize: "16px",
          }}
        />

        <button
          onClick={handleAskAI}
          style={{
            background: "linear-gradient(135deg, #6366F1, #A855F7)",
            color: "white",
            border: "none",
            padding: "15px 25px",
            borderRadius: "15px",
            cursor: "pointer",
          }}
        >
          Ask AI
        </button>
      </div>
    </div>
  );
}

export default SearchBar;