import type { PostMeta } from "~/types";
import type { Route } from "./+types/details";
import ReactMarkDown from "react-markdown";
import { Link } from "react-router";
import { FaArrowLeft, FaBackward } from "react-icons/fa";

export async function loader({ params, request }: Route.LoaderArgs): Promise<{
  postMeta: PostMeta;
  markdown: string;
}> {
  const { slug } = params;
  const url = new URL("/posts-meta.json", request.url);
  const response = await fetch(url.href);

  if (!response.ok) throw new Error("Failed to fetch data");

  const index = await response.json();
  const postMeta = index.find((post: PostMeta) => post.slug == slug);
  if (!postMeta) throw new Response("Post not found", { status: 404 });

  // Dynamically import raw markdown
  const markdown = await import(`../../posts/${slug}.md?raw`);

  return {
    postMeta,
    markdown: markdown.default,
  };
}

const BlogDetails = ({ loaderData }: Route.ComponentProps) => {
  const { postMeta, markdown } = loaderData;

  console.log(postMeta, markdown);
  return (
    <div className="pt-28 space-y-8 mb-12">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <p className="border-l border-slate-300 px-2">
          {new Date(postMeta.date).toLocaleDateString()}
        </p>
        <h1 className="text-4xl">{postMeta.title}</h1>
      </div>

      {/* Content */}
      <div className="prose prose-invert max-w-none mb-12 ">
        <ReactMarkDown>{markdown}</ReactMarkDown>
      </div>

      {/* Controls */}
      <Link to={"/blog"} className="flex items-center gap-2">
        <FaArrowLeft /> Back To Posts
      </Link>
    </div>
  );
};

export default BlogDetails;
