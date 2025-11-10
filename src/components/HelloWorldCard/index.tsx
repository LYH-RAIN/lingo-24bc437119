import React, { useState } from 'react';

const HelloWorldCard = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div 
      className="relative max-w-md w-full bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 opacity-20 animate-gradient"></div>
      
      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-blue-400/30 blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-12 h-12 rounded-full bg-purple-400/30 blur-xl animate-float animation-delay-2000"></div>
      <div className="absolute top-1/3 right-1/4 w-6 h-6 rounded-full bg-pink-400/30 blur-xl animate-float animation-delay-3000"></div>
      
      <div className="relative z-10 p-10 flex flex-col items-center text-center">
        <div 
          className={`w-32 h-32 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center mb-8 cursor-pointer transition-all duration-500 ${
            isHovered ? 'scale-110 shadow-[0_0_40px_-10px_rgba(56,189,248,0.7)]' : 'scale-100'
          }`}
          onClick={handleClick}
        >
          <div className="text-5xl">👋</div>
        </div>
        
        <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 mb-4 animate-pulse">
          Hello World!
        </h1>
        
        <p className="text-lg text-white/80 mb-8 leading-relaxed">
          Welcome to this beautiful React application with TypeScript and Tailwind CSS.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <button 
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 active:scale-95"
            onClick={handleClick}
          >
            Click Me!
          </button>
          
          <button className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95">
            Learn More
          </button>
        </div>
        
        {clickCount > 0 && (
          <div className="mt-6 px-4 py-2 bg-black/30 rounded-full text-cyan-300 text-sm font-medium animate-bounce">
            You've clicked {clickCount} time{clickCount !== 1 ? 's' : ''}!
          </div>
        )}
      </div>
    </div>
  );
};

export default HelloWorldCard;