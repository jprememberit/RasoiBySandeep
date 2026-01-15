import "./Hero.css";
import SplitText from "../SplitText";

export default function Hero() {
  return (
    <section id="home" className="hero">
      
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        
        <div className="hero-badge">
          <span className="dot" />
          Home-cooked Punjabi flavors in Oslo
        </div>

        
        <SplitText
          text="Rasoi by Sandeep"
          tag="h1"
          className="hero-title"
          delay={18}
          duration={0.7}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 34 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.2}
          rootMargin="-80px"
          textAlign="left"
        />

        <p className="hero-subtitle">
          Authentic Punjabi meals made in small batches — rich spices, fresh ingredients,
          and the kind of comfort food you remember.
        </p>
        <div className="hero-meta">
          <div className="meta-item">
            <span className="meta-title">Pickup</span>
            <span className="meta-text">Fast & easy</span>
          </div>
          <div className="meta-divider" />
          <div className="meta-item">
            <span className="meta-title">Portions</span>
            <span className="meta-text">Family-friendly</span>
          </div>
          <div className="meta-divider" />
          <div className="meta-item">
            <span className="meta-title">Made fresh</span>
            <span className="meta-text">Weekly batches</span>
          </div>
        </div>
      </div>
    </section>
  );
}
