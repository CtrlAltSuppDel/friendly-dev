import { Link } from "react-router";
import type { Project } from "~/types";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link to={`/projects/${project.id}`}>
      <div className="flex flex-col rounded-2xl overflow-hidden hover:scale-[1.02] transition ease-in-out duration-300 h-full bg-white">
        <img
          src={project.image}
          alt={project.title}
          className="h-40 object-cover w-full block"
        />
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
    </Link>
  );
};

export default ProjectCard;
