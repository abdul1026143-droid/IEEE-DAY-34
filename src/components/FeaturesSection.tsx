
import FeatureCard from "./FeatureCard";
import { features } from "../data/content";

function FeaturesSection() {
  return (
    <section className="section" id="features">
      <span className="eyebrow">WHAT WE OFFER</span>
      <h2>Everything you need to succeed</h2>

      <div className="features">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
