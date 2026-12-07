
interface TestimonialCardProps {
  name: string;
  designation: string;
  description: string;
}

function TestimonialCard({
  name,
  designation,
  description
}: TestimonialCardProps) {
  return (
    <article className="testimonial-card">
      <p>"{description}"</p>
      <h3>{name}</h3>
      <span>{designation}</span>
    </article>
  );
}

export default TestimonialCard;
