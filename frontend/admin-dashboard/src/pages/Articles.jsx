import { useOptimistic } from "react";
import { FiPlus } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import Pagination from "../components/Pagination";
import ArticleList from "../features/article/ArticleList";
import ArticleOperator from "../features/article/ArticleOperator";
import { useArticles } from "../features/article/useArticles";
import { useUser } from "../features/authentication/useUser";

function Articles() {
  const { isAdmin } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const limit = searchParams.get("limit") ?? 10;
  const { articles, currentPage, totalCount, totalPages, isLoading } =
    useArticles();

  const [optimisticArticles, optimisticDeleteArticle] = useOptimistic(
    articles,
    (curArticles, curArticleId) =>
      curArticles.filter((article) => article._id !== curArticleId),
  );

  function handleChangePage(page) {
    searchParams.set("page", page);
    setSearchParams(searchParams);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Articles</h1>
          <p className="text-muted-foreground">
            {isAdmin ? "Manage all articles" : "Manage your articles"}
          </p>
        </div>
        <Link to="/articles/new" className="btn-primary">
          <FiPlus size={18} />
          New Article
        </Link>
      </div>

      {/* Filters */}
      <ArticleOperator />

      {/* Articles Table */}

      <div className="card">
        <div className="table-container">
          <ArticleList
            isLoading={isLoading}
            articles={optimisticArticles}
            optimisticDeleteArticle={optimisticDeleteArticle}
          />
        </div>

        {/* Pagination */}
        <div className="px-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handleChangePage}
            totalItems={totalCount}
            itemsPerPage={limit}
          />
        </div>
      </div>
    </div>
  );
}
export default Articles;
