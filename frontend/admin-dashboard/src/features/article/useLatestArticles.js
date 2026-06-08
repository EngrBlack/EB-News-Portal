import { useQuery } from "@tanstack/react-query";
import { getLatestArticles } from "../../lib/apiArticles";

export function useLatestArticles() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["latest-articles"],
    queryFn: getLatestArticles,
  });

  return {
    latestArticles: data?.data || [],
    isLoading,
    error,
  };
}
