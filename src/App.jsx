import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import RecommendationPanel from "./components/RecommendationPanel";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const handleAskAI = async () => {
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    const productList = products
      .map(
        (p) =>
          `${p.name} - $${p.price} - ${p.category} - ${p.features}`
      )
      .join("\n");

    const prompt = `
User query: "${query}"

Products:
${productList}

Recommend the best matching products from the list only.
Return only product names separated by commas.
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }
    );

    const aiText =
      response.data.candidates[0].content.parts[0].text;

    const filtered = products.filter((p) =>
      aiText.toLowerCase().includes(p.name.toLowerCase())
    );

    setRecommendations(filtered);
  } catch (error) {
    console.error(error);
    alert("AI request failed");
  }
};

  return (
    <div
      style={{
        background: "#0A0A14",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Navbar />

      {/* Hero Section */}
      <div style={{ textAlign: "center", marginTop: "60px" }}>
        <h1
          style={{
            fontSize: "48px",
            background:
              "linear-gradient(135deg,#7cc5ff,#b08cff,#f08cff)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          🤖 AI Product Recommender
        </h1>

        <p style={{ color: "#94A3B8", marginTop: "10px" }}>
          Discover products with AI-powered recommendations
        </p>
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        handleAskAI={handleAskAI}
      />

      <RecommendationPanel
        recommendations={recommendations}
      />

      <div style={{ padding: "40px 120px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          All Products
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;