import React from 'react';
import { heroImages } from '../constants/heroImages';
import { getSeason, seasonLabels } from '../constants/seasonLabels';

interface HeroImageProps {
  month: number;
}

const HeroImage: React.FC<HeroImageProps> = ({ month }) => {
  const image = heroImages.find((img) => img.month === month) || heroImages[0];
  const season = getSeason(month);

  return (
    <div className="relative w-full h-64 md:h-96 overflow-hidden rounded-t-2xl shadow-inner group">
      <img 
        src={image.url} 
        alt={image.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-6 left-8 text-white">
        <span className="text-sm font-semibold tracking-widest uppercase opacity-80">
          {seasonLabels[season]}
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-1">
          {image.title}
        </h2>
        <p className="text-sm mt-2 opacity-70 italic">
          Photography by {image.photographer}
        </p>
      </div>
    </div>
  );
};

export default HeroImage;
