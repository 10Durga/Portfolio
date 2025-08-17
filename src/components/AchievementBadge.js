import React from 'react';

function AchievementBadge({ title, description, icon: Icon }) {
  return (
    <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-lg p-4 border border-green-400/20 hover:border-green-400/50 transition-all duration-300 hover:scale-105">
      <div className="flex items-center mb-3">
        <div className="p-2 rounded-full bg-green-400/20 mr-3">
          <Icon className="w-5 h-5 text-green-400" />
        </div>
        <h3 className="text-white font-bold text-sm">{title}</h3>
      </div>
      <p className="text-gray-300 text-sm">{description}</p>
    </div>
  );
}

export default AchievementBadge;
