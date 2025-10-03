import { Link } from "react-router";
import type { Posts } from "~/types";

const PostCard = ({ post }: { post: Posts }) => {
  return (
    <div className="w-full mx-auto bg-mydark shadow-2xl text-white py-4 px-8 rounded-l-2xl rounded-r-4xl">
      <h2 className="text-xl font-medium text-accent">{post.title}</h2>
      <h3 className="text-xs mt-1">
        {new Date(post.date).toLocaleDateString()}
      </h3>
      <p className="mt-4 text-sm">{post.excerpt}</p>
      <Link
        to={`/blog/${post.slug}`}
        className="mt-4 text-sm text-accent block"
      >
        Read More...
      </Link>
    </div>
  );
};

export default PostCard;
