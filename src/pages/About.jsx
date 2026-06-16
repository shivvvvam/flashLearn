import React from 'react';
import './About.css'; // Optional: You can inline styles if preferred

const About = () => {
  const features = [
    { icon: 'bi-lightning', title: 'Fast Recall', color: 'text-warning' },
    { icon: 'bi-brush', title: 'Custom Themes', color: 'text-info' },
    { icon: 'bi-graph-up', title: 'Progress Tracking', color: 'text-success' },
  ];

  return (
    <main className="about-page">
      <section className="hero">
        <h1>Welcome to FlashLearn</h1>
        <p>Where learning meets elegance and interactivity</p>
      </section>

      <section className="features">
        <h2>Explore Features</h2>
        <div className="feature-cards">
          {features.map((f, i) => (
            <div className="card" key={i}>
              <i className={`bi ${f.icon} ${f.color}`}></i>
              <h3>{f.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <h3>1M+</h3>
          <p>Flashcards Created</p>
        </div>
        <div className="stat">
          <h3>98%</h3>
          <p>User Satisfaction</p>
        </div>
        <div className="stat">
          <h3>120+</h3>
          <p>Countries Reached</p>
        </div>
      </section>

      <section className="team">
        <h2>Meet the Team</h2>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="text" placeholder="Role" />
          <button type="submit">Add Member</button>
        </form>
      </section>

      <section className="cta">
        <h2>Ready to Learn Smarter?</h2>
        <button>Get Started</button>
      </section>
    </main>
  );
};

export default About;