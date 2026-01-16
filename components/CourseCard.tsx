
import React from 'react';
import { Star, CheckCircle, Video, Users } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
  isPurchased?: boolean;
  onPurchase?: (course: Course) => void;
  onView?: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ 
  course, 
  compact = false, 
  isPurchased = false,
  onPurchase,
  onView
}) => {
  const handleAction = () => {
    if (isPurchased || course.isFree) {
      onView?.(course);
    } else {
      onPurchase?.(course);
    }
  };

  return (
    <div className={`bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden flex flex-col transition-all active:scale-[0.98] ${compact ? 'min-w-[220px] w-56' : 'w-full'}`}>
      <div className="relative h-36">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        {isPurchased ? (
          <span className="absolute top-4 left-4 bg-emerald-500 text-white text-[9px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
            <CheckCircle className="w-3 h-3" /> OWNED
          </span>
        ) : course.isFree ? (
          <span className="absolute top-4 left-4 bg-emerald-600 text-white text-[9px] font-black px-3 py-1.5 rounded-full shadow-lg">FREE ACCESS</span>
        ) : (
          <span className="absolute top-4 left-4 bg-blue-600 text-white text-[9px] font-black px-3 py-1.5 rounded-full shadow-lg tracking-widest">PREMIUM</span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
           <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md uppercase tracking-widest">{course.category}</span>
        </div>
        <h3 className="text-[13px] font-black text-slate-900 line-clamp-2 min-h-[40px] leading-tight mb-2">{course.title}</h3>
        
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-4">
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" /> 2.4k
          </div>
          <div className="flex items-center gap-1">
            <Video className="w-3 h-3" /> 120+ Lvl
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {course.rating}
          </div>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
          <div className="flex flex-col">
            {course.isFree || isPurchased ? (
              <span className="text-emerald-600 font-black text-lg">FREE</span>
            ) : (
              <>
                <span className="text-slate-900 font-black text-lg tracking-tighter">₹{course.price}</span>
                {course.oldPrice && <span className="text-[10px] text-slate-300 font-bold line-through">₹{course.oldPrice}</span>}
              </>
            )}
          </div>
          <button 
            onClick={handleAction}
            className={`text-[10px] font-black px-5 py-3 rounded-2xl shadow-md transition-all ${
              isPurchased || course.isFree 
                ? 'bg-slate-900 text-white' 
                : 'bg-blue-600 text-white shadow-blue-200'
            }`}
          >
            {isPurchased ? 'OPEN LIBRARY' : course.isFree ? 'START NOW' : 'ENROLL BATCH'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
