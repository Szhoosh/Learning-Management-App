import { Card } from './Card';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';
import { Star, Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  image?: string;
  progress?: number;
  rating?: number;
  students?: number;
  duration?: string;
  enrolled?: boolean;
  onClick?: (id: string) => void;   // ✅ must be here
  children?: React.ReactNode;   
  showDetailsButton?: boolean; // whether to show the "View Details" button
}

export function CourseCard({
  id,
  title,
  instructor,
  image,
  progress,
  rating,
  students,
  duration,
  enrolled = false,
  showDetailsButton = true,
}: CourseCardProps) {
  const navigate = useNavigate();

  return (
    <Card hover>
      {/* Course Image */}
      <div className="relative h-48 overflow-hidden rounded-t-xl">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        )}
        {enrolled && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white rounded-full text-sm">
            Enrolled
          </div>
        )}
      </div>

      {/* Course Info */}
      <div className="p-5 flex flex-col space-y-4">
        <div>
          <h3 className="text-gray-900 font-semibold mb-1">{title}</h3>
          <p className="text-gray-500 mb-4">by {instructor}</p>

          {/* Metadata */}
          <div className="flex items-center gap-4 mb-4 text-gray-600 text-sm">
            {rating !== undefined && (
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{rating}</span>
              </div>
            )}
            {students !== undefined && (
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{students.toLocaleString()}</span>
              </div>
            )}
            {duration && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{duration}</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar or Details Button */}
        {enrolled && progress !== undefined ? (
          <ProgressBar progress={progress} showLabel />
        ) : (
          showDetailsButton && (
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate(`/course/details/${id}`)}
            >
              View Details
            </Button>
          )
        )}
      </div>
    </Card>
  );
}
