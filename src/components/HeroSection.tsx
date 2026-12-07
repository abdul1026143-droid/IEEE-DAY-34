
function HeroSection() {
  return (
    <section className="hero">
      <span className="eyebrow">YOUR WORKSPACE, REIMAGINED</span>
      <h1>Work smarter.<br /><br />Achieve more.</h1>
      <p>
        NexaFlow helps modern teams manage projects,
        collaborate and achieve their goals.
      </p>
      <div className="hero-buttons">
        <button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
          Explore Features
        </button>
        <a href="#testimonials">See Testimonials</a>
      </div>
      <div className="hero-visual">
        <div className="visual-icon">✦</div>
        <h2>Your ideas. Your progress.</h2>
        <p>Everything your team needs in one place.</p>
      </div>
    </section>
  );
}

export default HeroSection;
