// PERF: Split from monolithic index.html
// PERF: Add loading="lazy" to image
// PERF: Add explicit width/height
// MOBILE: Enhanced touch targets and responsive layout
import { motion } from 'framer-motion';
import type { Project } from '../types';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <motion.div
      className="relative group cursor-pointer touch-manipulation"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      // PERF: Add key prop for React list optimization
      key={project.id}
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-64 sm:h-56 md:h-64 object-cover rounded-xl" 
        loading="lazy"
        width="400"
        height="300"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-xl flex flex-col justify-end p-6"
      >
        <h3 className="text-xl font-bold text-white">{project.title}</h3>
        <p className="text-text_dim text-sm">{project.category}</p>
      </motion.div>
    </motion.div>
  );
}