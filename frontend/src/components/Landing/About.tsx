import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <div className="about-badge">About</div>
        <h2 className="about-title">Why LifeOS exists</h2>
        <p className="about-text">
          LifeOS started as a graduation project with a simple goal: bring
          tasks, projects, notes, and AI assistance together in one clean
          workspace — instead of juggling five different apps to stay
          organized.
        </p>
        <p className="about-text">
          Every feature here — from task management to the AI Assistant — was
          designed and built with a focus on being genuinely useful, not just
          visually polished.
        </p>
      </div>
    </section>
  );
};

export default About;