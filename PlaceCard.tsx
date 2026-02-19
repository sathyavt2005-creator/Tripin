
import React from 'react';
import { Place, Category } from '../types';

interface PlaceCardProps {
  place: Place;
  onClick: (place: Place) => void;
  showPrice?: boolean;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place, onClick, showPrice = false }) => {
  return (
    <div 
      className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full"
      onClick={() => onClick(place)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={place.image} 
          alt={place.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-blue-900 shadow-sm">
          {place.category}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-lg text-slate-800 group-hover:text-red-600 transition-colors line-clamp-1">
            {place.name}
          </h3>
          <div className="flex items-center text-amber-500 font-bold">
            <span className="mr-1">★</span>
            <span className="text-sm text-slate-700">{place.rating}</span>
          </div>
        </div>
        <p className="text-slate-500 text-xs mb-3 flex items-center">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {place.location}
        </p>
        <p className="text-slate-600 text-sm line-clamp-2 mb-4 flex-grow">
          {place.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
          {showPrice && place.pricePerNight && (
            <div>
              <span className="text-lg font-bold text-slate-900">${place.pricePerNight}</span>
              <span className="text-xs text-slate-500"> / night</span>
            </div>
          )}
          {showPrice && place.priceLevel && (
            <span className="text-green-700 font-bold">{place.priceLevel}</span>
          )}
          {!showPrice && (
             <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Learn More</span>
          )}
          
          <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm">
            {place.category === Category.HOTEL ? 'Book' : 'View'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;
