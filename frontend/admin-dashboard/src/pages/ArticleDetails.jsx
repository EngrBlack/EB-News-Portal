import { format, parseISO } from "date-fns";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiEdit2,
  FiFolder,
  FiUser,
} from "react-icons/fi";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useAuth } from "../context/AuthContext";
import useArticle from "../features/article/useArticle";
import { formatId } from "../utils/helper";

function ArticleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { article, isLoading, error } = useArticle(id);
  console.log(article);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ClipLoader color="hsl(221, 83%, 53%)" size={40} />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <h2 className="text-2xl font-serif font-bold mb-2">
          Article Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          The article you're looking for doesn't exist.
        </p>
        <button onClick={() => navigate("/articles")} className="btn-primary">
          <FiArrowLeft size={18} />
          Back to Articles
        </button>
      </div>
    );
  }

  const canEdit = isAdmin || article.authorId === user?.id;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <button onClick={() => navigate("/articles")} className="btn-ghost">
          <FiArrowLeft size={20} />
          <span>Back</span>
        </button>
        {canEdit && (
          <Link to={`/articles/edit/${article.id}`} className="btn-primary">
            <FiEdit2 size={18} />
            Edit Article
          </Link>
        )}
      </div>

      {/* Article Content */}
      <article className="card overflow-hidden">
        {/* Featured Image */}
        {article?.imageUrl && (
          <div className="aspect-video w-full bg-muted">
            <img
              src={article?.imageUrl}
              alt={article?.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 lg:p-8">
          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`badge ${
                  article.status === "published"
                    ? "badge-success"
                    : "badge-warning"
                }`}
              >
                {article?.status}
              </span>
              {
                <span className="badge-secondary">
                  {article?.category?.name}
                </span>
              }
            </div>
            <p className="bg-muted px-2 py-1 rounded text-sm font-bold">
              Author:{" "}
              <span className="italic ml-1">{article?.author?.name}</span>
            </p>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            {article?.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
            <span className="flex items-center gap-2">
              <FiUser size={16} />
              {article.authorName}
            </span>
            <span className="flex items-center gap-2">
              <FiCalendar size={16} />
              {format(parseISO(article?.createdAt), "MMMM d, yyyy")}
            </span>
            {article.updatedAt !== article.createdAt && (
              <span className="flex items-center gap-2">
                <FiClock size={16} />
                Updated {format(parseISO(article.updatedAt), "MMM d, yyyy")}
              </span>
            )}

            <span className="flex items-center gap-2">
              <FiFolder size={16} />
              {article?.category?.name}
            </span>
          </div>

          {/* Excerpt */}
          <p className="text-lg text-muted-foreground mb-6 italic">
            {article?.excerpt}
          </p>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {article?.description
              ?.split("\n")
              .filter((paragraph) => paragraph.trim() !== "")
              .map((paragraph, index) => (
                <p key={index} className="mb-4 text-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
          </div>

          {/* Article Info Footer */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
              <div>
                <span className="font-medium">Slug: </span>
                <code className="bg-muted px-2 py-1 rounded text-xs">
                  {article?.slug}
                </code>
              </div>
              <div>
                <span className="font-medium">ID: </span>
                <code className="bg-muted px-2 py-1 rounded text-xs">
                  {formatId(article?._id)}
                </code>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default ArticleDetails;
