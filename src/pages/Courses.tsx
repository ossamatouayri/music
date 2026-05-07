import { useState } from 'react';
import CourseCard from '../components/CourseCard';
import './Courses.css';

const ALL_COURSES = [
  {
    id: 'suno-ai-masterclass',
    title: 'Suno AI Music Creation Masterclass',
    description: 'Learn how to write powerful prompts, create better melodies, improve vocals, and generate professional AI music.',
    level: 'Beginner',
    category: 'Suno AI',
    lessons: 24,
    price: 49,
    image: 'https://images.unsplash.com/photo-1514525253361-bee243870eb2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'youtube-growth',
    title: 'YouTube Music Growth System',
    description: 'Learn titles, thumbnails, SEO, Shorts strategy, and how to make your music videos reach more viewers.',
    level: 'Intermediate',
    category: 'YouTube',
    lessons: 18,
    price: 59,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'distrokid-distribution',
    title: 'DistroKid & Music Distribution',
    description: 'Learn how to prepare covers, metadata, releases, artist branding, and publish music professionally.',
    level: 'Beginner',
    category: 'Distribution',
    lessons: 12,
    price: 39,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gnawa-remix',
    title: 'Gnawa Remix Creator Academy',
    description: 'Learn how to create modern Moroccan/Gnawa-inspired remixes with spiritual vibes and viral energy.',
    level: 'Advanced',
    category: 'Gnawa Remix',
    lessons: 30,
    price: 69,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop'
  }
];

const CATEGORIES = ['All', 'Beginner', 'YouTube', 'Suno AI', 'Distribution', 'Gnawa Remix'];

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = activeCategory === 'All' 
    ? ALL_COURSES 
    : ALL_COURSES.filter(c => c.category === activeCategory || c.level === activeCategory);

  return (
    <div className="courses-page">
      <section className="courses-hero">
        <div className="container">
          <h1>Master Your <span className="text-gold">Music Craft</span></h1>
          <p>Explore our premium curriculum designed for the modern AI music creator.</p>
        </div>
      </section>

      <section className="courses-list">
        <div className="container">
          <div className="filter-bar">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="courses-grid">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
