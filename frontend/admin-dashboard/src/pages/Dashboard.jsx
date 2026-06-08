import {
  FiClock,
  FiFileText,
  FiFolder,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import ActivityLog from "../components/ActivityLog";
import { useData } from "../context/DataContext";

import { useArticleStats } from "../features/article/useArticleStats";
import { useUser } from "../features/authentication/useUser";
import RecentArticle from "../features/stats/RecentArticle";
import StatCard from "../features/stats/StatCard";
import { formatName } from "../utils/helper";
import PopularArticle from "../features/stats/PopularArticle";
import TrendingArticle from "../features/stats/TrendingArticle";
import { useAuthors } from "./../features/author/useAuthors";

function Dashboard() {
  const { logs } = useData();
  console.log(logs);
  const { user, isAdmin } = useUser();
  const { authors } = useAuthors();
  const { stats } = useArticleStats();

  const statCards = [
    {
      label: "Total Articles",
      value: stats?.totalArticles,
      icon: FiFileText,
      color: "text-primary",
    },
    {
      label: "Published",
      value: stats?.publishedArticles,
      icon: FiTrendingUp,
      color: "text-success",
    },
    {
      label: "Drafts",
      value: stats?.draftArticles,
      icon: FiClock,
      color: "text-warning",
    },
    {
      label: "Categories",
      value: stats?.totalCategories,
      icon: FiFolder,
      color: "text-accent-foreground",
    },
  ];

  if (isAdmin) {
    statCards.push({
      label: "Authors",
      value: authors?.length,
      icon: FiUsers,
      color: "text-primary",
    });
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-serif font-bold">
          Welcome back, {formatName(user?.name)}
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your news portal
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <RecentArticle />
        <ActivityLog />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <PopularArticle />
        <TrendingArticle />
      </div>
    </div>
  );
}
export default Dashboard;
