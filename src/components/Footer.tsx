import { Link } from 'react-router-dom';
import { Music, Youtube, Instagram, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <Music className="logo-icon" />
            <span>Suno Money Lab</span>
          </Link>
          <p className="footer-description">
            The premium academy for AI music creators. Learn to build a professional music business with Suno AI and Gnawa inspiration.
          </p>
          <div className="social-links">
            <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Academy</h4>
          <ul>
            <li><Link to="/courses">All Courses</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/free-resources">Free Resources</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Student Login</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Contact Support</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Get the latest AI music tips and course updates.</p>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email address" required />
            <button type="submit" className="btn btn-primary">Join</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Suno Money Lab. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
