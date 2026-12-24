import { featuresData } from "../data/data";

function Whychoose() {
  return (
    <section className="features">
      <div className="features-container">
        <div className="features-header">
          <h2>Why Choose Blogify?</h2>
          <p>
            Built with modern technologies and best practices to provide the
            best blogging experience.
          </p>
        </div>

        <div className="features-grid">
          {featuresData.map((item) => (
            <div className="feature-card" key={item.id}>
              <div className="feature-icon">
                <img src={item.icon} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Whychoose;