
import React, { useState, useEffect } from 'react';

interface CarouselProps {
  banners: Array<{ id: number, image: string, title: string }>;
}

const Carousel: React.FC<CarouselProps> = ({ banners }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [banners]);

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full h-44 overflow-hidden bg-slate-200">
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="min-w-full h-full relative">
            <img 
              src={banner.image} 
              alt={banner.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
              <h3 className="text-white font-black text-lg tracking-tight drop-shadow-lg">{banner.title}</h3>
            </div>
          </div>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {banners.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${current === i ? 'bg-white w-6' : 'bg-white/40 w-1.5'}`} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
