import { useQuery } from "@tanstack/react-query";
import { getTrendingArticles } from "../../lib/apiArticles";

export function useTrendingArticles() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["trending-articles"],
    queryFn: getTrendingArticles,
  });

  return {
    trendingArticles: data || [],
    isLoading,
    error,
  };
}
