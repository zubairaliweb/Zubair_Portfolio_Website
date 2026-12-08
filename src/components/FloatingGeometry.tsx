import React from 'react';

interface FloatingGeometryProps {
  type?: 'cube' | 'octahedron' | 'ring' | 'concentric' | 'bracket' | 'data-nodes' | 'matrix';
  size?: number;
  color?: 'black' | 'cherry' | 'mixed';
  className?: string;
  speed?: 'slow' | 'medium' | 'fast';
  delay?: number;
}

export const FloatingGeometry: React.FC<FloatingGeometryProps> = ({
  type = 'cube',
  size = 64,
  color = 'mixed',
  className = '',
  speed = 'slow',
  delay = 0,
}) => {
  const strokeColor = color === 'cherry' ? '#CD0000' : color === 'black' ? '#000000' : '#CD0000';
  const secondaryStroke = color === 'cherry' ? '#CD0000' : '#000000';
  const duration = speed === 'slow' ? 16 : speed === 'medium' ? 12 : 8;

  const renderShape = () => {
    switch (type) {
      case 'cube':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full"
            style={{
              animation: `floatRotate ${duration}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* Isometric 3D Wireframe Cube */}
            <polygon
              points="50,15 85,35 50,55 15,35"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeOpacity="0.4"
              fill="rgba(239, 237, 230, 0.2)"
            />
            <polygon
              points="15,35 50,55 50,85 15,65"
              stroke={secondaryStroke}
              strokeWidth="1.5"
              strokeOpacity="0.3"
              fill="rgba(0, 0, 0, 0.02)"
            />
            <polygon
              points="50,55 85,35 85,65 50,85"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeOpacity="0.35"
              fill="rgba(205, 0, 0, 0.03)"
            />
            {/* Cherry Red Node Vertices */}
            <circle cx="50" cy="15" r="2.5" fill="#CD0000" fillOpacity="0.7" />
            <circle cx="85" cy="35" r="2" fill="#000000" fillOpacity="0.6" />
            <circle cx="15" cy="35" r="2" fill="#000000" fillOpacity="0.6" />
            <circle cx="50" cy="55" r="3" fill="#CD0000" fillOpacity="0.8" />
            <circle cx="50" cy="85" r="2" fill="#000000" fillOpacity="0.6" />
          </svg>
        );

      case 'octahedron':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full"
            style={{
              animation: `floatSpin ${duration * 1.2}s linear infinite`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* 3D Wireframe Diamond Octahedron */}
            <polygon
              points="50,10 85,50 50,90 15,50"
              stroke={secondaryStroke}
              strokeWidth="1.5"
              strokeOpacity="0.35"
            />
            <line x1="15" y1="50" x2="85" y2="50" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="3 3" />
            <line x1="50" y1="10" x2="50" y2="90" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.4" />
            <circle cx="50" cy="10" r="2.5" fill="#CD0000" fillOpacity="0.8" />
            <circle cx="50" cy="90" r="2.5" fill="#CD0000" fillOpacity="0.8" />
            <circle cx="15" cy="50" r="2" fill="#000000" fillOpacity="0.6" />
            <circle cx="85" cy="50" r="2" fill="#000000" fillOpacity="0.6" />
          </svg>
        );

      case 'ring':
      case 'concentric':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full"
            style={{
              animation: `floatRotate ${duration}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* Concentric Elliptical 3D Orbital Rings */}
            <ellipse
              cx="50"
              cy="50"
              rx="42"
              ry="18"
              transform="rotate(-25 50 50)"
              stroke={secondaryStroke}
              strokeWidth="1.2"
              strokeOpacity="0.3"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="38"
              ry="14"
              transform="rotate(35 50 50)"
              stroke={strokeColor}
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <circle cx="78" cy="38" r="2.5" fill="#CD0000" fillOpacity="0.75" />
            <circle cx="22" cy="62" r="2" fill="#000000" fillOpacity="0.5" />
          </svg>
        );

      case 'bracket':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 80 80"
            fill="none"
            className="w-full h-full font-mono font-black"
            style={{
              animation: `floatSlow ${duration}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* Minimal Software Code Brackets in 3D Perspective */}
            <path
              d="M 28 20 L 14 40 L 28 60"
              stroke={secondaryStroke}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.3"
            />
            <line
              x1="36"
              y1="58"
              x2="44"
              y2="22"
              stroke="#CD0000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.45"
            />
            <path
              d="M 52 20 L 66 40 L 52 60"
              stroke={secondaryStroke}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.3"
            />
          </svg>
        );

      case 'data-nodes':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full"
            style={{
              animation: `floatRotate ${duration}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* Business Intelligence Data Nodes Constellation */}
            <line x1="20" y1="70" x2="45" y2="35" stroke="#000000" strokeWidth="1" strokeOpacity="0.25" />
            <line x1="45" y1="35" x2="80" y2="45" stroke="#000000" strokeWidth="1" strokeOpacity="0.25" />
            <line x1="45" y1="35" x2="65" y2="80" stroke="#CD0000" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 2" />
            <line x1="20" y1="70" x2="65" y2="80" stroke="#000000" strokeWidth="1" strokeOpacity="0.2" />
            
            <circle cx="20" cy="70" r="3" fill="#000000" fillOpacity="0.5" />
            <circle cx="45" cy="35" r="4.5" fill="#CD0000" fillOpacity="0.75" />
            <circle cx="80" cy="45" r="3.5" fill="#000000" fillOpacity="0.6" />
            <circle cx="65" cy="80" r="3" fill="#CD0000" fillOpacity="0.65" />
          </svg>
        );

      case 'matrix':
      default:
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 90 90"
            fill="none"
            className="w-full h-full"
            style={{
              animation: `floatSlow ${duration}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          >
            {/* Fine Geometric Grid Matrix with Highlight Dots */}
            <line x1="15" y1="15" x2="75" y2="15" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            <line x1="15" y1="45" x2="75" y2="45" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            <line x1="15" y1="75" x2="75" y2="75" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            <line x1="15" y1="15" x2="15" y2="75" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            <line x1="45" y1="15" x2="45" y2="75" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            <line x1="75" y1="15" x2="75" y2="75" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.2" />
            
            <circle cx="45" cy="45" r="3" fill="#CD0000" fillOpacity="0.7" />
            <circle cx="75" cy="15" r="2" fill="#000000" fillOpacity="0.5" />
            <circle cx="15" cy="75" r="2" fill="#CD0000" fillOpacity="0.5" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`pointer-events-none select-none inline-block ${className}`}
      aria-hidden="true"
    >
      {renderShape()}
    </div>
  );
};
