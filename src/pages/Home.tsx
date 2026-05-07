import { Play, CheckCircle, ArrowRight, Zap, Youtube, BarChart, CreditCard, Layout } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import './Home.css';

const Home = () => {
  const featuredCourses = [
    {
      id: 'suno-ai-masterclass',
      title: 'Suno AI Music Creation Masterclass',
      description: 'Learn how to write powerful prompts, create better melodies, improve vocals, and generate professional AI music.',
      level: 'All Levels',
      lessons: 24,
      price: 49,
      image: 'https://images.unsplash.com/photo-1514525253361-bee243870eb2?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'youtube-growth',
      title: 'YouTube Music Growth System',
      description: 'Learn titles, thumbnails, SEO, Shorts strategy, and how to make your music videos reach more viewers.',
      level: 'Intermediate',
      lessons: 18,
      price: 59,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'distrokid-distribution',
      title: 'DistroKid & Music Distribution',
      description: 'Learn how to prepare covers, metadata, releases, artist branding, and publish music professionally.',
      level: 'Beginner',
      lessons: 12,
      price: 39,
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'gnawa-remix',
      title: 'Gnawa Remix Creator Academy',
      description: 'Learn how to create modern Moroccan/Gnawa-inspired remixes with spiritual vibes and viral energy.',
      level: 'Advanced',
      lessons: 30,
      price: 69,
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="moroccan-pattern"></div>
        <div className="gradient-glow" style={{ top: '-10%', left: '-10%' }}></div>
        <div className="gradient-glow" style={{ bottom: '-10%', right: '-10%', background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)' }}></div>
        
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-badge">The Future of Music Creation</span>
            <h1>Turn AI Music Into a <span className="text-gold">Real Creator Business</span></h1>
            <p>Master the full workflow of creating AI-powered music, building viral Moroccan/Gnawa-inspired remixes, publishing on YouTube, distributing your tracks, and monetizing your music content.</p>
            <div className="hero-btns">
              <button className="btn btn-primary">Start Learning <ArrowRight size={18} /></button>
              <button className="btn btn-secondary"><Play size={18} /> Watch Free Lesson</button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="visual-card glass main-visual">
              <div className="waveform">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="wave-bar" style={{ height: `${Math.random() * 80 + 20}%`, animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
              <div className="visual-overlay">
                <div className="ai-badge">AI Powered</div>
              </div>
            </div>
            <div className="visual-card glass float-card-1">
              <Youtube className="text-orange" />
              <span>Viral Growth</span>
            </div>
            <div className="visual-card glass float-card-2">
              <Music className="text-gold" />
              <span>Gnawa Vibez</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Section */}
      <section className="trust">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <Zap className="text-gold" />
              <h4>Suno AI Music Creation</h4>
            </div>
            <div className="trust-item">
              <Youtube className="text-orange" />
              <h4>YouTube Music Growth</h4>
            </div>
            <div className="trust-item">
              <BarChart className="text-purple" />
              <h4>DistroKid Distribution</h4>
            </div>
            <div className="trust-item">
              <Layout className="text-gold" />
              <h4>Thumbnail & SEO Strategy</h4>
            </div>
            <div className="trust-item">
              <CreditCard className="text-orange" />
              <h4>Music Monetization System</h4>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Courses Section */}
      <section className="featured-courses">
        <div className="container">
          <div className="section-header">
            <h2>Our <span className="text-gold">Premium Courses</span></h2>
            <p>Accelerate your music journey with our expert-led programs.</p>
          </div>
          <div className="courses-grid">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why this academy Section */}
      <section className="why-academy bg-alt">
        <div className="container academy-container">
          <div className="academy-image">
            <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop" alt="Music Studio" className="rounded-img" />
            <div className="experience-badge glass">
              <span className="big-num">5+</span>
              <span>Years of<br/>Experience</span>
            </div>
          </div>
          <div className="academy-content">
            <span className="section-tag">Expert Instruction</span>
            <h2>Built From <span className="text-gold">Real Music Creation</span> Experience</h2>
            <p>This academy is not theory. It is based on real workflows: creating AI music, designing thumbnails, publishing to YouTube, preparing releases, and building a music creator business.</p>
            <ul className="academy-list">
              <li><CheckCircle className="text-gold" /> Proven Suno AI prompting strategies</li>
              <li><CheckCircle className="text-gold" /> Authentic Gnawa fusion techniques</li>
              <li><CheckCircle className="text-gold" /> Real-world distribution workflows</li>
              <li><CheckCircle className="text-gold" /> YouTube algorithm optimization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Workflow Section */}
      <section className="workflow">
        <div className="container">
          <div className="section-header">
            <h2>Your <span className="text-gold">Path to Success</span></h2>
            <p>A step-by-step process to build your AI music business.</p>
          </div>
          <div className="workflow-steps">
            {[
              { step: 1, title: 'Generate music idea', desc: 'Conceptualize your next viral hit.' },
              { step: 2, title: 'Create Suno prompt', desc: 'Master the art of AI communication.' },
              { step: 3, title: 'Improve style and vocals', desc: 'Refine and polish your AI output.' },
              { step: 4, title: 'Design thumbnail and cover', desc: 'Create stunning visuals that click.' },
              { step: 5, title: 'Upload to YouTube', desc: 'Optimize for maximum reach.' },
              { step: 6, title: 'Distribute with DistroKid', desc: 'Get your music on all platforms.' },
              { step: 7, title: 'Track analytics and monetize', desc: 'Scale your business and earn.' }
            ].map((item, idx) => (
              <div key={idx} className="workflow-card glass">
                <div className="step-num">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                {idx < 6 && <ArrowRight className="step-arrow" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Premium Offer Section */}
      <section className="premium-offer glass">
        <div className="container offer-container">
          <div className="offer-content">
            <h2>Everything You Need To <span className="text-gold">Start Your AI Music Business</span></h2>
            <div className="offer-grid">
              {[
                'Video lessons', 'Prompt templates', 'Thumbnail examples', 
                'DistroKid upload checklist', 'YouTube title formulas', 
                'Monetization strategy', 'Private updates'
              ].map((item, i) => (
                <div key={i} className="offer-item">
                  <CheckCircle className="text-gold" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-primary">Join the Full Academy</button>
          </div>
          <div className="offer-visual">
            <div className="bundle-stack">
              <div className="bundle-card glass card-1">Course Pack</div>
              <div className="bundle-card glass card-2">Template Kit</div>
              <div className="bundle-card glass card-3">Bonus Content</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our <span className="text-gold">Students Say</span></h2>
          </div>
          <div className="testimonials-grid">
            {[
              { name: 'Yassine', role: 'Music Creator', text: 'This academy changed my life. I went from knowing nothing about AI to having 10k monthly listeners on Spotify!' },
              { name: 'Sara', role: 'Beginner Artist', text: 'The Gnawa remix section is pure gold. I finally understood how to blend traditional vibes with modern beats.' },
              { name: 'Amine', role: 'YouTube Creator', text: 'The SEO strategy alone is worth the price. My music channel views tripled in just two months.' }
            ].map((t, i) => (
              <div key={i} className="testimonial-card glass">
                <div className="quote">"</div>
                <p>{t.text}</p>
                <div className="testimonial-user">
                  <div className="user-avatar">{t.name[0]}</div>
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Free Resources Section */}
      <section className="free-resources bg-alt">
        <div className="container resources-container">
          <div className="resources-content">
            <h2>Free AI Music <span className="text-gold">Prompt Pack</span></h2>
            <p>Get started today with our curated list of professional Suno AI prompts that generate high-quality results every time.</p>
            <form className="capture-form glass" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <button type="submit" className="btn btn-primary">Download Free Pack</button>
            </form>
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-box glass">
            <h2>Start Building Your Music Creator Business Today</h2>
            <p>Join over 1,000+ students already making money with AI music.</p>
            <div className="cta-btns">
              <button className="btn btn-primary">Join The Academy</button>
              <button className="btn btn-secondary">Explore Courses</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
