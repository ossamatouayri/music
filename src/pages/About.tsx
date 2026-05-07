import { Music, Award, Users, ShieldCheck } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>Redefining <span className="text-gold">Music Creation</span></h1>
          <p>We are on a mission to empower creators with the tools of the future.</p>
        </div>
      </section>

      <section className="about-content container">
        <div className="about-grid">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>Suno Money Lab started as a small community of Moroccan music producers experimenting with AI. We discovered that the intersection of traditional Gnawa rhythms and modern AI generation created something truly unique.</p>
            <p>Today, we help thousands of students worldwide bridge the gap between creative vision and professional execution. Whether you're a programmer looking to dive into music or a musician embracing AI, we have a place for you.</p>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-num">10k+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">50+</span>
                <span className="stat-label">Lessons</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">98%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1514525253361-bee243870eb2?q=80&w=1200&auto=format&fit=crop" alt="Academy" className="rounded-img" />
          </div>
        </div>
      </section>

      <section className="values bg-alt">
        <div className="container">
          <div className="section-header">
            <h2>Our <span className="text-gold">Core Values</span></h2>
          </div>
          <div className="values-grid">
            <div className="value-card glass">
              <Music className="text-purple" size={40} />
              <h3>Creative Integrity</h3>
              <p>We believe AI is a tool to enhance human creativity, not replace it. We teach how to use it with purpose.</p>
            </div>
            <div className="value-card glass">
              <Award className="text-gold" size={40} />
              <h3>Quality First</h3>
              <p>We don't just teach "how to use a tool". We teach how to produce high-value, professional-grade music.</p>
            </div>
            <div className="value-card glass">
              <Users className="text-orange" size={40} />
              <h3>Community Driven</h3>
              <p>Our students are our greatest asset. We foster a collaborative environment for growth.</p>
            </div>
            <div className="value-card glass">
              <ShieldCheck className="text-gold" size={40} />
              <h3>Transparency</h3>
              <p>We share real workflows, real numbers, and real experiences. No gatekeeping.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
