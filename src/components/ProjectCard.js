import React, { useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

function ProjectCard({ title, description, tech, github, features }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="bg-gray-900 bg-opacity-90 backdrop-blur-xl rounded-xl p-6 border border-green-400/30 hover:border-green-400/60 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-400/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-green-400">{title}</h3>
        <div className={`transition-transform duration-300 ${isHovered ? 'rotate-45' : ''}`}>
          <ExternalLink className="w-5 h-5 text-green-400" />
        </div>
      </div>
      
      <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
      
      {features && (
        <div className="mb-4">
          <h4 className="text-white font-semibold mb-2">Key Features:</h4>
          <ul className="text-sm text-gray-400 space-y-1">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center">
                <ArrowRight className="w-3 h-3 text-green-400 mr-2" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((t, i) => (
          <span 
            key={i} 
            className="px-3 py-1 bg-gradient-to-r from-green-400/20 to-blue-400/20 text-green-400 rounded-full text-sm border border-green-400/30"
          >
            {t}
          </span>
        ))}
      </div>
      
      {github && (
        <a 
          href={github} 
          className="inline-flex items-center text-green-400 hover:text-white transition-colors group"
        >
          <Github className="w-4 h-4 mr-2 group-hover:animate-pulse" />
          View Source Code
        </a>
      )}
    </div>
  );
}

export default ProjectCard;
