import { Link } from "react-router";

const Pagination = ({
  totalPages,
  currentPage,
  currentCategory,
}: {
  totalPages: number;
  currentPage: number;
  currentCategory?: string;
}) => {
  return (
    <div className="flex gap-4">
      {Array.from({ length: totalPages }, (element, index) => (
        <Link
          to={`/projects?page=${index + 1}&category=${currentCategory || "All"}`}
          key={index + 1}
          className={`link-base ${currentPage === index + 1 ? "link-active" : "link-hover"}`}
        >
          {index + 1}
        </Link>
      ))}
    </div>
  );
};

export default Pagination;
