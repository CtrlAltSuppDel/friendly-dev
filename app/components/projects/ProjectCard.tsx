import { useState } from "react";
import { Link } from "react-router";
import type { Project } from "~/types";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link to={`/projects/${project.id}`}>
      <div className="group relative">
        {/* Radial hover background - en dehors pour éviter overflow-hidden */}
        <div className="absolute inset-0 -z-10 bg-radial from-primary to-accent/40 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300 scale-110"></div>

        {/* Card content avec overflow-hidden pour éviter la ligne */}
        <div className="relative flex flex-col hover:scale-[1.02] transition ease-in-out duration-300 h-full rounded-2xl overflow-hidden bg-white">
          {/* Image */}
          <img
            src={project.image}
            alt={project.title}
            className="h-40 object-cover w-full block"
          />

          {/* Description */}
          <div className="bg-white text-black font-bold text-lg px-4 py-2 border-none w-full">
            <h2 className="mt-1 text-xl">{project.title}</h2>
            <p className="mt-2 text-slate-800 italic font-light text-sm h-12">
              {project.description}
            </p>
            <p className="flex justify-between text-sm font-extralight mt-4">
              <span className="inline-block text-primary font-medium">
                {project.category}
              </span>
              <span className="inline-block">
                {project.date.toLocaleString()}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
