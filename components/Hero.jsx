import "./Hero.css";
import homepage from "../assets/home-page.avif";

export function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${homepage})` }}
    >
      <div className="overlay"></div>

      <div className="hero-content">

        <p className="hero-tag">
          UP GOVERNMENT, 80G & 12A REGISTERED NGO
        </p>

        <h1 className="hero-title">
          It's that easy to bring a <br />
          <span>Smile on Their Faces</span>
        </h1>

        <button className="donate-btn">
          Donate Now
        </button>

        <p className="hero-description">
          We don't ask for much, just help us with what you can.
          <br />
          Be it <strong>Money</strong>, <strong>Skill</strong> or
          <strong> Your Time</strong>.
        </p>

        <div className="scroll-down">
          ↓
        </div>

      </div>
    </section>
  );
}