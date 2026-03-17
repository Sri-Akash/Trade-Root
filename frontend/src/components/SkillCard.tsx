import React from 'react';
import { Link } from 'react-router-dom';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
  userName?: string;
  userId?: string;
  distance?: number;
  onTradeRequest?: (skillId: string) => void;
}

const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  userName,
  userId,
  distance,
  onTradeRequest,
}) => {
  const getCategoryIcon = (category: string) => {
    const icons: Record<string, JSX.Element> = {
      'home-repair': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      'tutoring': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      'cooking': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
      'tech': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      'creative': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      'outdoor': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      'wellness': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      'transport': (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    };
    return icons[category] || icons['other'];
  };

  const getLevelBadge = (level: string) => {
    const colors: Record<string, string> = {
      beginner: 'bg-earth-100 text-earth-700',
      intermediate: 'bg-primary-100 text-primary-700',
      advanced: 'bg-primary-500 text-white',
      expert: 'bg-primary-700 text-white',
    };
    return colors[level] || colors['beginner'];
  };

  const formatCategory = (category: string) => {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
            {getCategoryIcon(skill.category)}
          </div>
          <div>
            <h3 className="font-semibold text-earth-800">{skill.name}</h3>
            <p className="text-sm text-earth-500">{formatCategory(skill.category)}</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelBadge(skill.level)}`}>
          {skill.level}
        </span>
      </div>

      <p className="text-earth-600 text-sm mb-4 line-clamp-2">{skill.description}</p>

      <div className="flex items-center justify-between text-sm text-earth-500 mb-4">
        <span>⏱️ {skill.estimatedHours}h estimated</span>
        {distance !== undefined && (
          <span>📍 {distance.toFixed(1)} km away</span>
        )}
      </div>

      {userName && (
        <div className="mb-4 pb-4 border-t border-earth-100 pt-4">
          <p className="text-sm text-earth-600">
            Offered by <span className="font-medium text-earth-800">{userName}</span>
          </p>
        </div>
      )}

      {onTradeRequest && (
        <button
          onClick={() => onTradeRequest(skill._id!)}
          className="w-full btn-primary"
        >
          Request Trade
        </button>
      )}

      {!onTradeRequest && userId && (
        <Link
          to={`/profile/${userId}`}
          className="block text-center btn-secondary"
        >
          View Profile
        </Link>
      )}
    </div>
  );
};

export default SkillCard;
