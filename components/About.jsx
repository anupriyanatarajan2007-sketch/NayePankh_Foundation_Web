import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <h4 className="about-subtitle">
          ABOUT US
        </h4>

        <h1 className="about-title">
          Empowering Lives Through Education & Humanity
        </h1>

        <div className="about-content">

          <p className="fade delay1">
            NayePankh Foundation is a registered NGO dedicated to creating
            opportunities for underprivileged children and families.
          </p>

          <p className="fade delay2">
            We believe that every child deserves quality education,
            proper guidance and a chance to build a brighter future.
          </p>

          <p className="fade delay3">
            Through scholarships, digital learning, food distribution,
            health awareness and skill development programs,
            we bring positive change to communities.
          </p>

          <p className="fade delay4">
            Together with volunteers and supporters, we continue to
            spread hope, inspire confidence and transform lives every day.
          </p>

        </div>

      </div>

    </section>
  );
}