import Hero from "~/components/Hero";
import type { Route } from "./+types/index";
import type { Project } from "~/types";
import FeaturedProjects from "~/components/home/FeaturedProjects";
import AboutPreview from "~/components/about/AboutPreview";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Aurelius | Home" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; error?: string }> {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);

    if (!res.ok) {
      return {
        projects: [],
        error: `Server responded with ${res.status} : ${res.statusText}`,
      };
    }

    const data: Project[] = await res.json();

    return {
      projects: data,
    };
  } catch (error: any) {
    console.log(error.message);
    return {
      projects: [],
      error: "Could not Reach Project Server. Please try again later.",
    };
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { projects, error } = loaderData;

  return (
    <>
      <FeaturedProjects projects={projects} />
      <AboutPreview />
    </>
  );
}
