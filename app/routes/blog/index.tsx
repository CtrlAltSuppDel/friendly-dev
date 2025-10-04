import { URL } from "url";
import type { Route } from "./+types";
import type { Posts } from "~/types";
import PostCard from "~/components/blog/PostCard";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: Posts[]; error?: string }> {
  try {
    const url = new URL("/posts-meta.json", request.url);
    const res = await fetch(url.href);

    if (!res.ok)
      return {
        error: `Error. Server responded with ${res.status} : ${res.statusText}`,
        posts: [],
      };

    const data = await res.json();

    return {
      posts: data,
    };
  } catch (error: any) {
    console.log(error);
    return {
      error: `An error has occured: ${error.message}`,
      posts: [],
    };
  }
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const { posts } = loaderData;

  console.log(posts);
  return (
    <div className="pt-28 w-1/2">
      <div className="py-8">
        <h2 className="text-3xl text-white font-bold mb-8">Blog page</h2>
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard post={post} key={post.slug} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
