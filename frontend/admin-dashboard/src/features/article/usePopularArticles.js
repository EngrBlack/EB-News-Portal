import { useQuery } from "@tanstack/react-query";
import { getPopularArticles } from "../../lib/apiArticles";

export function usePopularArticles() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["popular-articles"],
    queryFn: getPopularArticles,
  });

  return {
    popularArticles: data || [],
    isLoading,
    error,
  };
}
