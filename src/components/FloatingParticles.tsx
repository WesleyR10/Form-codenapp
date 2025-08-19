import { JSX, useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  animationDelay: number;
  size: number;
}

function FloatingParticles(): JSX.Element {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = (): Particle[] => {
      const particleCount = window.innerWidth < 768 ? 15 : 25;
      return Array.from({ length: particleCount }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        animationDelay: Math.random() * 20,
        size: Math.random() * 3 + 2,
      }));
    };

    setParticles(generateParticles());

    const handleResize = () => {
      setParticles(generateParticles());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="floating-particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.animationDelay}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingParticles;