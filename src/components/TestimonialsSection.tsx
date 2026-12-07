
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../data/content";

function TestimonialsSection() {
  return (
    <section className="section" id="testimonials">
      <span className="eyebrow">CUSTOMER STORIES</span>
      <h2>What people say about us</h2>

      <div className="features">
        {testimonials.map((item) => (
          <TestimonialCard
            key={item.id}
            name={item.name}
            designation={item.designation}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
