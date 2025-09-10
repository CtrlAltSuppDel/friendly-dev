import ProjectCard from "~/components/projects/ProjectCard";
import type { Route } from "./+types";
import type { Project } from "~/types";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  try {
    const res = await fetch("http://localhost:8000/projects");

    if (!res.ok) throw new Error("An error has occured !");

    const data = await res.json();
    return { projects: data };
  } catch (error: any) {
    console.log(error.message);
    return { projects: [] };
  }
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects } = loaderData;
  console.log(projects);
  return (
    <>
      <h2 className="sectionTitle">Projects</h2>
      <div className="grid sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-12 mt-8">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </>
  );
};

export default ProjectsPage;
