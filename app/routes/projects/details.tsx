import type { Project } from "~/types";
import type { Route } from "./+types/details";
import TextIcon from "~/components/projects/details/TextIcon";
import { IoPersonSharp } from "react-icons/io5";
import { PiStackOverflowLogoThin } from "react-icons/pi";
import { FaArrowLeft, FaExternalLinkAlt, FaReact } from "react-icons/fa";
import { useNavigate } from "react-router";

export async function clientLoader({
  request,
  params,
}: Route.ClientLoaderArgs): Promise<{ data?: Project; error?: String }> {
  try {
    const res = await fetch(`http://localhost:8000/projects/${params.id}`);

    if (!res.ok) {
      return {
        error: `Server responded with ${res.status} : ${res.statusText}`,
      };
    }

    const data: Project = await res.json();
    return {
      data,
    };
  } catch (error: any) {
    console.log("An error occured:", error.message);
    return {
      error: "Could not Reach Project Server. Please try again later.",
    };
  }
}

export function HydrateFallback() {
  return <div>Loading...</div>;
}

const ProjectDetails = ({ loaderData }: Route.ComponentProps) => {
  const { data: project, error } = loaderData;
  const navigate = useNavigate();

  if (error || !project) {
    return <p className="text-red-500 mt-4">{error}</p>;
  }

  return (
    <>
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-blue-400 hover:text-blue-500 mb-6 transition gap-4 hover:cursor-pointer"
      >
        <FaArrowLeft /> <span className="inline-block">Back To Projects</span>
      </button>
      <div className="grid gap-8 items-start md:grid-cols-2">
        <div>
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        <div className="space-y-4">
          <h2 className="font-bold text-4xl text-shadow-accent text-shadow-xs">
            {project.title}
          </h2>
          <h5>{project.date.toLocaleString()}</h5>
          <p className="text-lg">{project.description}</p>
          <div className="flex gap-4">
            <TextIcon>
              {project.category == "Fullstack" ? (
                <PiStackOverflowLogoThin />
              ) : (
                <FaReact />
              )}
              <span className="">{project.category}</span>
            </TextIcon>
            <TextIcon>
              <FaExternalLinkAlt />
              <a href={project.url}>Visit Site</a>
            </TextIcon>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
