import ProjectCard from "~/components/projects/ProjectCard";
import type { Route } from "./+types";
import type { Project } from "~/types";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; error?: string }> {
  try {
    const res = await fetch("http://localhost:8000/projects");

    if (!res.ok) {
      return {
        projects: [],
        error: `Server responded with ${res.status} : ${res.statusText}`,
      };
    }

    const data = await res.json();
    return { projects: data };
  } catch (error: any) {
    console.log(error.message);
    return {
      projects: [],
      error: "Could not Reach Project Server. Please try again later.",
    };
  }
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, error } = loaderData;
  return (
    <>
      <h2 className="sectionTitle">Projects</h2>
      {error ? (
        <p className="text-red-500 mt-4">{error}</p>
      ) : (
        <div className="grid sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-12 mt-8">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      )}
    </>
  );
};

export default ProjectsPage;
