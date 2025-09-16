import { Link } from "react-router";

const CategoriesFilter = ({
  categories,
  currentCategory,
  currentPage,
  totalPages,
}: {
  categories: string[];
  currentCategory: string;
  currentPage: number;
  totalPages: number;
}) => {
  return (
    <div className="flex gap-4">
      {categories.map((category, index) => (
        <Link
          to={`/projects?page=1&category=${category}`}
          key={category}
          className={`link-base ${currentCategory === category ? "link-active" : "link-hover"}`}
        >
          {category}
        </Link>
      ))}
    </div>
  );
};

export default CategoriesFilter;
