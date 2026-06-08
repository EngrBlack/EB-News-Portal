import { useQuery } from "@tanstack/react-query";
import { getArticleStats } from "../../lib/apiArticles";

export function useArticleStats() {
  const {
    data: stats,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["stats"],
    queryFn: getArticleStats,
    retry: true,
  });

  return {
    stats,
    isLoading,
    error,
  };
}
