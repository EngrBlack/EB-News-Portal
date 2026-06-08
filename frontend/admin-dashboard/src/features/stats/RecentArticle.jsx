import { format, parseISO } from "date-fns";
import { useLatestArticles } from "../article/useLatestArticles";
import { Link } from "react-router-dom";
import { FiFileText } from "react-icons/fi";

function RecentArticle() {
  const { latestArticles: recentArticles } = useLatestArticles();

  return (
    <div className="card">
      <div className="card-header flex-row items-center justify-between">
        <div>
          <h3 className="card-title text-lg">Recent Articles</h3>
          <p className="card-description">Latest articles in the system</p>
        </div>
        <Link to="/articles" className="btn-ghost text-sm">
          View all
        </Link>
      </div>
      <div className="card-content">
        <div className="space-y-3">
          {recentArticles?.map((article) => (
            <Link
              key={article?._id}
              to={`/articles/${article?._id}`}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <FiFileText className="text-muted-foreground" size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate group-hover:text-primary transition-colors">
                  {article?.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {article?.author?.name} •{" "}
                  {article?.createdAt
                    ? format(parseISO(article.createdAt), "MMM d, yyyy")
                    : "No date"}
                </p>
              </div>
              <span
                className={`badge ${
                  article?.status === "published"
                    ? "badge-success"
                    : "badge-warning"
                }`}
              >
                {article?.status}
              </span>
            </Link>
          ))}
          {recentArticles?.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No articles yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecentArticle;
