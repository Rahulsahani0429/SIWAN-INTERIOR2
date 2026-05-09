import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { pageBanners, steps, aboutTrustPoints } from '../data';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="page-wrapper">
      <PageBanner
        slides={pageBanners.about}
        title="About SIWAN INTERIOR"
        subtitle="Our Story"
        description="Premium interior design, wallpaper, and decoration services for modern homes, offices, shops, and commercial spaces in Siwan."
        pageName="About Us"
      />

      <section className="section about">
        <div className="about-grid">
          <div>
            <Reveal><div className="section-tag">Company Story</div></Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">Crafting <span className="text-highlight-underline">Beautiful Interior</span> Spaces</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="about-body">SIWAN INTERIOR provides premium interior decoration services with modern design concepts, stylish wallpapers, elegant wall treatments, and high-quality finishing work.</p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="about-body" style={{ marginTop: '1rem' }}>We create visually attractive and comfortable spaces for homes, offices, shops, and commercial interiors with elegant finishing and premium quality materials.</p>
            </Reveal>
            <Reveal delay={0.35}>
              <div style={{ display: 'grid', gap: '0.7rem', marginTop: '1.8rem' }}>
                {aboutTrustPoints.map(point => (
                  <div key={point} style={{ color: '#444', fontSize: '0.95rem', lineHeight: '1.5' }}>✓ {point}</div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn-primary">Get Free Consultation</Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="about-images">
              <div className="about-img"><img src="/about.png" alt="Interior Designer at work" /></div>
              <div className="about-img"><img src="/hero2.png" alt="Residential design" /></div>
              <div className="about-img"><img src="/hero1.png" alt="Interior design" /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section" style={{ background: 'var(--green-light)' }}>
        <div className="about-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <Reveal>
            <div className="service-card" style={{ padding: '3rem', cursor: 'default' }}>
              <div className="section-tag">Our Mission</div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text)' }}>Premium <span className="text-highlight">Interior Quality</span></h3>
              <p style={{ color: '#555', lineHeight: '1.7' }}>To deliver modern interior design, wallpaper solutions, decorative frames, and elegant finishing with friendly service and premium materials.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="service-card" style={{ padding: '3rem', cursor: 'default' }}>
              <div className="section-tag">Our Vision</div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text)' }}>Trusted Local <span className="text-highlight">Interior Service</span></h3>
              <p style={{ color: '#555', lineHeight: '1.7' }}>To be Siwan's trusted choice for wallpaper installation, interior decoration, wall treatments, and space transformation services.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="process">
        <div style={{ textAlign: 'center' }}>
          <Reveal><div className="section-tag" style={{ color: '#c8ddd9' }}>Design Philosophy</div></Reveal>
          <Reveal delay={0.1}><h2 className="section-title" style={{ color: 'white' }}>Why Clients <span className="text-highlight-underline">Trust Us</span></h2></Reveal>
        </div>
        <div className="process-track">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.1}>
              <div className="process-step">
                <div className="step-num">{s.num}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
}
