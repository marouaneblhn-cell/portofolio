import { useEffect, useRef, useState } from 'react';
import { Users, Palette, Sparkles } from 'lucide-react';

interface ExpertiseCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  skills: string[];
  delay: number;
  isVisible: boolean;
}

const ExpertiseCard = ({
  icon,
  title,
  description,
  skills,
  delay,
  isVisible,
}: ExpertiseCardProps) => {
  return (
    <div
      className={`glass-card glass-card-hover p-8 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6">
        <div className="text-purple-400">{icon}</div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>

      {/* Description */}
      <p className="text-zinc-400 mb-6 leading-relaxed">{description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-sm text-zinc-300 bg-white/5 rounded-lg border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function Expertise() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const expertiseData = [
    {
      icon: <Users size={28} />,
      title: 'User Research',
      description:
        'Conducting comprehensive research to understand user needs, behaviors, and pain points to inform design decisions.',
      skills: ['User Interviews', 'Visual Design'],
    },
    {
      icon: <Palette size={28} />,
      title: 'Interface Design',
      description:
        'Crafting beautiful and intuitive interfaces that delight users while meeting business objectives.',
      skills: ['Wireframing', 'Prototyping'],
    },
    {
      icon: <Sparkles size={28} />,
      title: 'User Experience',
      description:
        'Designing seamless user journeys that make complex tasks simple and enjoyable.',
      skills: ['Prototyping', 'Usability Testing'],
    },
  ];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute right-0 top-1/3 w-[500px] h-[500px]"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Core Expertise
          </h2>
        </div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseData.map((item, index) => (
            <ExpertiseCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
              skills={item.skills}
              delay={index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
