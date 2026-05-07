import { useParams, Link } from 'react-router-dom';
import { Play, CheckCircle, Clock, BookOpen, Star, HelpCircle } from 'lucide-react';
import './CourseDetails.css';

const COURSE_DATA = {
  'suno-ai-masterclass': {
    title: 'Suno AI Music Creation Masterclass',
    description: 'Master the art of AI music generation. From complex prompting to professional vocal processing, this course covers it all.',
    instructor: 'Yassine Suno',
    price: 49,
    image: 'https://images.unsplash.com/photo-1514525253361-bee243870eb2?q=80&w=1200&auto=format&fit=crop',
    learnings: [
      'Understanding AI Music Creation',
      'Writing Powerful Suno Prompts',
      'Creating Moroccan/Gnawa Styles',
      'Improving Melody and Vocals',
      'Remix Structure',
      'Exporting and Preparing Music'
    ],
    modules: [
      { title: 'Module 1: Understanding AI Music Creation', lessons: 4 },
      { title: 'Module 2: Writing Powerful Suno Prompts', lessons: 6 },
      { title: 'Module 3: Creating Moroccan/Gnawa Styles', lessons: 5 },
      { title: 'Module 4: Improving Melody and Vocals', lessons: 3 },
      { title: 'Module 5: Remix Structure', lessons: 4 },
      { title: 'Module 6: Exporting and Preparing Music', lessons: 2 }
    ],
    faq: [
      { q: 'Do I need a musical background?', a: 'No, this course is designed for both beginners and experienced producers.' },
      { q: 'What software do I need?', a: 'You only need a Suno AI account and basic audio editing software (which we provide free options for).' },
      { q: 'Is there a money-back guarantee?', a: 'Yes, we offer a 14-day money-back guarantee if you are not satisfied.' }
    ]
  }
};

const CourseDetails = () => {
  const { id } = useParams();
  const course = COURSE_DATA[id as keyof typeof COURSE_DATA] || COURSE_DATA['suno-ai-masterclass'];

  return (
    <div className="course-details-page">
      <section className="course-header">
        <div className="container">
          <div className="course-header-grid">
            <div className="course-info">
              <Link to="/courses" className="back-link">← Back to Courses</Link>
              <h1>{course.title}</h1>
              <p className="description">{course.description}</p>
              <div className="header-meta">
                <div className="meta-item"><Star className="text-gold" size={20} fill="#d4af37" /> 4.9 (1,240 ratings)</div>
                <div className="meta-item"><Clock size={20} /> 12.5 Hours Content</div>
                <div className="meta-item"><BookOpen size={20} /> 24 Lessons</div>
              </div>
              <div className="instructor">
                <div className="instructor-avatar">Y</div>
                <span>Created by <strong>{course.instructor}</strong></span>
              </div>
            </div>
            
            <div className="course-sidebar">
              <div className="sidebar-card glass">
                <div className="preview-video">
                  <img src={course.image} alt="Preview" />
                  <button className="play-overlay"><Play fill="white" /></button>
                </div>
                <div className="sidebar-content">
                  <div className="price-tag">${course.price}</div>
                  <button className="btn btn-primary buy-btn">Buy Now</button>
                  <p className="guarantee">14-Day Money-Back Guarantee</p>
                  <ul className="sidebar-list">
                    <li><CheckCircle size={16} /> Lifetime Access</li>
                    <li><CheckCircle size={16} /> 12 Downloadable resources</li>
                    <li><CheckCircle size={16} /> Access on mobile and TV</li>
                    <li><CheckCircle size={16} /> Certificate of completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="course-body">
        <div className="container">
          <div className="body-grid">
            <div className="main-content">
              <div className="content-block glass">
                <h3>What you will learn</h3>
                <div className="learn-grid">
                  {course.learnings.map((item, i) => (
                    <div key={i} className="learn-item">
                      <CheckCircle className="text-gold" size={18} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="content-block">
                <h3>Course Content</h3>
                <div className="modules-list">
                  {course.modules.map((mod, i) => (
                    <div key={i} className="module-item glass">
                      <div className="module-header">
                        <span>{mod.title}</span>
                        <span className="lesson-count">{mod.lessons} lessons</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="content-block">
                <h3>Frequently Asked Questions</h3>
                <div className="faq-list">
                  {course.faq.map((item, i) => (
                    <div key={i} className="faq-item glass">
                      <h4><HelpCircle size={18} className="text-purple" /> {item.q}</h4>
                      <p>{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetails;
