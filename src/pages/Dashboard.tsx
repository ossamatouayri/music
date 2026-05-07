import { Play, Download, Clock, BookOpen, Settings, LogOut } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const myCourses = [
    {
      title: 'Suno AI Music Creation Masterclass',
      progress: 65,
      lastLesson: 'Module 3: Creating Moroccan/Gnawa Styles',
      image: 'https://images.unsplash.com/photo-1514525253361-bee243870eb2?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'YouTube Music Growth System',
      progress: 20,
      lastLesson: 'Module 1: Understanding the Algorithm',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop'
    }
  ];

  const recentLessons = [
    { title: 'Writing Better Prompts', duration: '15:00', date: '2 days ago' },
    { title: 'Vocal Layering Techniques', duration: '22:00', date: '5 days ago' },
    { title: 'Setting Up DistroKid', duration: '10:00', date: '1 week ago' }
  ];

  return (
    <div className="dashboard-page">
      <div className="container dashboard-container">
        <aside className="dashboard-sidebar glass">
          <div className="user-profile">
            <div className="user-avatar-large">Y</div>
            <h3>Yassine Creator</h3>
            <p>Premium Student</p>
          </div>
          <nav className="dashboard-nav">
            <a href="#" className="active"><BookOpen size={20} /> My Courses</a>
            <a href="#"><Download size={20} /> Downloads</a>
            <a href="#"><Settings size={20} /> Settings</a>
            <a href="#" className="logout"><LogOut size={20} /> Logout</a>
          </nav>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-header">
            <h2>Welcome back, <span className="text-gold">Yassine!</span></h2>
            <p>You have completed 12 lessons this week. Keep it up!</p>
          </header>

          <section className="dashboard-section">
            <div className="section-header-row">
              <h3>My Courses</h3>
              <a href="/courses" className="text-gold">Explore more</a>
            </div>
            <div className="my-courses-grid">
              {myCourses.map((course, i) => (
                <div key={i} className="my-course-card glass">
                  <div className="my-course-img">
                    <img src={course.image} alt={course.title} />
                  </div>
                  <div className="my-course-info">
                    <h4>{course.title}</h4>
                    <div className="progress-container">
                      <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
                      <span className="progress-text">{course.progress}% Complete</span>
                    </div>
                    <p className="last-lesson">Next: {course.lastLesson}</p>
                    <button className="btn btn-primary continue-btn">Continue <Play size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="dashboard-grid-2">
            <section className="dashboard-section">
              <h3>Recent Lessons</h3>
              <div className="lessons-list">
                {recentLessons.map((lesson, i) => (
                  <div key={i} className="lesson-row glass">
                    <div className="lesson-play"><Play size={16} /></div>
                    <div className="lesson-info">
                      <h4>{lesson.title}</h4>
                      <span className="lesson-meta"><Clock size={12} /> {lesson.duration} • {lesson.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-section">
              <h3>Download Resources</h3>
              <div className="downloads-list">
                <div className="download-item glass">
                  <Download className="text-gold" />
                  <div>
                    <h4>Prompt Template Pack</h4>
                    <span>PDF • 2.4 MB</span>
                  </div>
                </div>
                <div className="download-item glass">
                  <Download className="text-purple" />
                  <div>
                    <h4>Gnawa Sample Pack</h4>
                    <span>WAV • 45 MB</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
