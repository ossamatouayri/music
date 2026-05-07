import { Link } from 'react-router-dom';
import { Play, Layers, Star } from 'lucide-react';
import './CourseCard.css';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  level: string;
  lessons: number;
  price: number;
  image: string;
}

const CourseCard = ({ id, title, description, level, lessons, price, image }: CourseCardProps) => {
  return (
    <div className="course-card glass">
      <div className="course-image">
        <img src={image} alt={title} />
        <div className="course-badge">{level}</div>
      </div>
      <div className="course-content">
        <div className="course-meta">
          <span><Layers size={16} /> {lessons} Lessons</span>
          <span><Star size={16} className="star-icon" /> 4.9</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="course-footer">
          <span className="price">${price}</span>
          <Link to={`/courses/${id}`} className="btn btn-secondary view-btn">
            View Course <Play size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
