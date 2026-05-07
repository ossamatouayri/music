import { CheckCircle } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter Pack',
      price: 19,
      description: 'Perfect for beginners starting their AI music journey.',
      features: [
        'Prompt templates',
        'Upload checklists',
        'Beginner lessons',
        'Community access',
        'Standard support'
      ],
      buttonText: 'Get Started',
      highlight: false
    },
    {
      name: 'Premium Academy',
      price: 79,
      description: 'The complete system for building a music creator business.',
      features: [
        'All premium courses',
        'Full video lessons',
        'All resource packs',
        'Monthly updates',
        'Priority support',
        'Gnawa Remix Masterclass'
      ],
      buttonText: 'Join Academy',
      highlight: true
    },
    {
      name: 'Mentorship',
      price: 199,
      description: 'One-on-one guidance to scale your music brand fast.',
      features: [
        'Everything in Premium',
        '1-on-1 coaching calls',
        'Channel review',
        'Direct email access',
        'Custom strategy plan',
        'Portfolio feedback'
      ],
      buttonText: 'Apply Now',
      highlight: false
    }
  ];

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <h1>Choose Your <span className="text-gold">Learning Path</span></h1>
          <p>Invest in your future as a music creator with our flexible pricing plans.</p>
        </div>
      </section>

      <section className="pricing-grid-section">
        <div className="container">
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <div key={i} className={`pricing-card glass ${plan.highlight ? 'highlighted' : ''}`}>
                {plan.highlight && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">/one-time</span>
                </div>
                <p className="description">{plan.description}</p>
                <ul className="features-list">
                  {plan.features.map((feature, j) => (
                    <li key={j}>
                      <CheckCircle className="text-gold" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'} pricing-btn`}>
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-faq container">
        <div className="section-header">
          <h2>Pricing FAQ</h2>
        </div>
        <div className="faq-grid">
          <div className="faq-item glass">
            <h4>Is it a subscription?</h4>
            <p>No, all our plans are one-time payments for lifetime access to the current content.</p>
          </div>
          <div className="faq-item glass">
            <h4>Can I upgrade later?</h4>
            <p>Absolutely! You can upgrade from Starter to Premium at any time by paying the difference.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
