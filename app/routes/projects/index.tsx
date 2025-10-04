import ProjectCard from "~/components/projects/ProjectCard";
import type { Route } from "./+types";
import type { Project } from "~/types";
import Controls from "~/components/projects/controls/Controls";
import { AnimatePresence, motion } from "motion/react";

export async function loader({ request }: Route.LoaderArgs): Promise<{
  projects: Project[];
  error?: string;
  totalPages?: number;
  currentPage?: number;
  categories?: string[];
  currentCategory?: string;
}> {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 1);
    const category = url.searchParams.get("category") || "All";
    const take = 2;

    if (!res.ok) {
      return {
        projects: [],
        error: `Server responded with ${res.status} : ${res.statusText}`,
      };
    }

    const data: Project[] = await res.json();
    const categories = [
      "All",
      ...new Set(data.map((element) => element.category)),
    ];
    const skip = take * (page - 1);

    const filteredProjects =
      category === "All"
        ? data
        : data.filter((project) => project.category === category);
    const paginatedProjects = filteredProjects.slice(skip, skip + take);
    const totalPages = Math.ceil(filteredProjects.length / take);

    return {
      projects: paginatedProjects,
      totalPages,
      currentPage: page,
      categories,
      currentCategory: category,
    };
  } catch (error: any) {
    console.log(error.message);
    return {
      projects: [],
      error: "Could not Reach Project Server. Please try again later.",
    };
  }
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const {
    projects,
    error,
    totalPages,
    currentPage,
    categories,
    currentCategory,
  } = loaderData;

  return (
    <div className="pt-28">
      <h2 className="sectionTitle">Projects</h2>
      {error ? (
        <p className="text-red-500 mt-4">{error}</p>
      ) : (
        <div className="">
          <Controls
            categories={categories}
            currentCategory={currentCategory}
            currentPage={currentPage}
            totalPages={totalPages}
          />

          <AnimatePresence mode="wait">
            <motion.div
              layout
              className="grid sm:grid-cols-[repeat(auto-fit,minmax(300px,300px))] gap-12 mt-8"
            >
              {projects.map((project) => (
                <motion.div key={project.id} layout>
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
