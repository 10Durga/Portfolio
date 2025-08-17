import React, { useState, useEffect } from 'react';

function SkillBar({ skill, level, color = "#00ff88" }) {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setWidth(level), 500);
    return () => clearTimeout(timer);
  }, [level]);

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-white font-medium">{skill}</span>
        <span className="text-green-400">{level}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${width}%`, 
            background: `linear-gradient(90deg, ${color}, ${color}88)` 
          }}
        />
      </div>
    </div>
  );
}

export default SkillBar;
