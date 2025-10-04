import { AnimatePresence, motion } from "motion/react";
import type { Project } from "~/types";
import ProjectCard from "../projects/ProjectCard";

const FeaturedProjects = ({
  projects,
  count = 4,
}: {
  projects: Project[];
  count?: number;
}) => {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, count);
  return (
    <section className="flex flex-col justify-center items-center">
      <h2 className="sectionTitle">Featured Projects</h2>
      <AnimatePresence mode="wait">
        <motion.div layout className="grid sm:grid-cols-2 gap-12 mt-8 mb-8">
          {featuredProjects.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default FeaturedProjects;
