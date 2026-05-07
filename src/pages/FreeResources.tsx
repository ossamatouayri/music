import { Download, FileText, Video, Headphones } from 'lucide-react';
import './FreeResources.css';

const FreeResources = () => {
  const resources = [
    {
      title: 'AI Music Prompt Pack',
      description: '50+ professional Suno AI prompts for various genres including Gnawa, Electronic, and Hip Hop.',
      icon: <FileText className="text-gold" size={30} />,
      type: 'PDF Guide'
    },
    {
      title: 'DistroKid Checklist',
      description: 'Everything you need to check before submitting your music to streaming platforms.',
      icon: <Download className="text-purple" size={30} />,
      type: 'Checklist'
    },
    {
      title: 'Thumbnail Template Kit',
      description: 'High-converting YouTube thumbnail layouts in PSD and Canva format.',
      icon: <Video className="text-orange" size={30} />,
      type: 'Asset Pack'
    },
    {
      title: 'Gnawa Sample Mini-Pack',
      description: 'A few high-quality percussion loops to kickstart your first Gnawa remix.',
      icon: <Headphones className="text-gold" size={30} />,
      type: 'WAV Samples'
    }
  ];

  return (
    <div className="free-resources-page">
      <section className="resources-hero">
        <div className="container">
          <h1>Free <span className="text-gold">Creator Tools</span></h1>
          <p>Get a head start with our collection of free resources and templates.</p>
        </div>
      </section>

      <section className="resources-grid-section container">
        <div className="resources-grid">
          {resources.map((res, i) => (
            <div key={i} className="resource-card glass">
              <div className="resource-icon">{res.icon}</div>
              <h3>{res.title}</h3>
              <p>{res.description}</p>
              <div className="resource-footer">
                <span className="res-type">{res.type}</span>
                <button className="btn btn-secondary res-btn">
                  Download <Download size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter-cta bg-alt">
        <div className="container cta-container glass">
          <h2>Want More Free Content?</h2>
          <p>Join our newsletter to get weekly tips on AI music creation and business.</p>
          <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default FreeResources;
