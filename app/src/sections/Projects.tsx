import { useEffect, useRef, useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'web' | 'mobile';
  description: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Redesign',
    category: 'web',
    description:
      'Complete redesign of an e-commerce platform focusing on improving user experience and increasing conversions.',
    image: '/e-commerce.jpg',
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'mobile',
    description:
      'A modern banking application designed to make financial management simple and secure.',
    image: '/banking-app.jpg',
  },
  {
    id: 3,
    title: 'SaaS Dashboard',
    category: 'web',
    description:
      'Analytics dashboard for a SaaS platform, designed to present complex data in an intuitive way.',
    image: '/dashboard.jpg',
  },
  {
    id: 4,
    title: 'Fitness Tracking App',
    category: 'mobile',
    description:
      'Health and fitness application with personalized workout plans and progress tracking.',
    image: '/fitness-app.jpg',
  },
  {
    id: 5,
    title: 'Learning Management System',
    category: 'web',
    description:
      'Online learning platform designed to enhance the educational experience.',
    image: '/lms.jpg',
  },
  {
    id: 6,
    title: 'Smart Home Interface',
    category: 'mobile',
    description:
      'Control interface for smart home devices, designed for simplicity and ease of use.',
    image: '/smart-home.jpg',
  },
];

type FilterType = 'all' | 'web' | 'mobile';

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredProjects = projects.filter((project) => {
    const matchesFilter =
      activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch =
      searchQuery === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Web Design', value: 'web' },
    { label: 'Mobile App', value: 'mobile' },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/4 top-1/2 w-[600px] h-[600px] -translate-y-1/2"
          style={{
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
        </div>

        {/* Search and Filter */}
        <div
          className={`flex flex-col md:flex-row gap-4 justify-center items-center mb-12 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 transition-colors"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === filter.value
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`glass-card overflow-hidden group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 font-medium flex items-center justify-center gap-2 hover:bg-purple-500/30 transition-all">
                  View Case Study
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-500">No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
