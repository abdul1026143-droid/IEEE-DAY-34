
import { useState } from "react";
import FeatureCard from "./FeatureCard";
import { features } from "../data/content";

function FeaturesSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFeatures =
    selectedCategory === "All"
      ? features
      : features.filter(
          (feature) => feature.category === selectedCategory
        );

  return (
    <section className="section" id="features">
      <span className="eyebrow">WHAT WE OFFER</span>
      <h2>Everything you need to succeed</h2>

      <div className="feature-filters">
        {["All", "Performance", "Security", "Analytics"].map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "filter-btn active" : "filter-btn"}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="features">
        {filteredFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>

      {filteredFeatures.length === 0 && (
        <p>No features found in this category.</p>
      )}
    </section>
  );
}

export default FeaturesSection;

