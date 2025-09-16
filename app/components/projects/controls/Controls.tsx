import CategoriesFilter from "./CategoriesFilter";
import Pagination from "./Pagination";

const Controls = ({
  categories,
  totalPages,
  currentCategory,
  currentPage,
}: {
  categories?: string[];
  currentCategory?: string;
  currentPage?: number;
  totalPages?: number;
}) => {
  return (
    <div className="space-y-4 mt-8">
      {categories && currentCategory && totalPages && (
        <CategoriesFilter
          categories={categories}
          currentPage={currentPage || 1}
          currentCategory={currentCategory}
          totalPages={totalPages}
        />
      )}

      {totalPages && totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage || 1}
          currentCategory={currentCategory}
        />
      )}
    </div>
  );
};

export default Controls;
