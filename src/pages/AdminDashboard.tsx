import { Plus, Users, DollarSign, BookOpen, BarChart2, Edit, Trash2 } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '$12,450', icon: <DollarSign className="text-gold" />, trend: '+15%' },
    { label: 'Active Students', value: '1,240', icon: <Users className="text-purple" />, trend: '+8%' },
    { label: 'Total Courses', value: '4', icon: <BookOpen className="text-orange" />, trend: '0%' },
    { label: 'Completion Rate', value: '68%', icon: <BarChart2 className="text-gold" />, trend: '+5%' }
  ];

  const courses = [
    { title: 'Suno AI Masterclass', students: 450, revenue: '$4,500', status: 'Published' },
    { title: 'YouTube Growth System', students: 320, revenue: '$3,200', status: 'Published' },
    { title: 'Gnawa Remix Academy', students: 180, revenue: '$2,700', status: 'Published' }
  ];

  return (
    <div className="admin-dashboard">
      <div className="container admin-container">
        <header className="admin-header">
          <div>
            <h1>Admin <span className="text-gold">Panel</span></h1>
            <p>Manage your academy courses and students.</p>
          </div>
          <button className="btn btn-primary"><Plus size={18} /> Add New Course</button>
        </header>

        <section className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card glass">
              <div className="stat-header">
                <div className="stat-icon">{stat.icon}</div>
                <span className={`stat-trend ${stat.trend.startsWith('+') ? 'up' : ''}`}>{stat.trend}</span>
              </div>
              <div className="stat-body">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="admin-content-grid">
          <div className="courses-management glass">
            <div className="section-header">
              <h3>Course Management</h3>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Students</th>
                  <th>Revenue</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course, i) => (
                  <tr key={i}>
                    <td>{course.title}</td>
                    <td>{course.students}</td>
                    <td>{course.revenue}</td>
                    <td><span className="status-badge">{course.status}</span></td>
                    <td className="actions">
                      <button className="action-btn"><Edit size={16} /></button>
                      <button className="action-btn delete"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="recent-activity glass">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              {[
                { user: 'Amine', action: 'enrolled in', target: 'Gnawa Remix Academy', time: '2 mins ago' },
                { user: 'Sara', action: 'completed', target: 'Suno AI Masterclass', time: '15 mins ago' },
                { user: 'Youssef', action: 'purchased', target: 'Starter Pack', time: '1 hour ago' }
              ].map((act, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-dot"></div>
                  <p><strong>{act.user}</strong> {act.action} <strong>{act.target}</strong></p>
                  <span>{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
