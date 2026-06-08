import { ClipLoader } from "react-spinners";
import Pagination from "../../components/Pagination";
import ArticleHeaders from "./ArticleHeaders";
import ArticleItem from "./ArticleItem";

function ArticleList({ isLoading, articles, optimisticDeleteArticle }) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ClipLoader color="hsl(221, 83%, 53%)" size={40} />
      </div>
    );
  }

  return (
    <table className="table">
      <thead className="table-header">
        <ArticleHeaders />
      </thead>
      <tbody>
        {articles?.map((article) => (
          <ArticleItem
            key={article?._id}
            article={article}
            optimisticDeleteArticle={optimisticDeleteArticle}
          />
        ))}
        {articles?.length === 0 && (
          <tr>
            <td
              colSpan={6}
              className="table-cell text-center py-8 text-muted-foreground"
            >
              No articles found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default ArticleList;
