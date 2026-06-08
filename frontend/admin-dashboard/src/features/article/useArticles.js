import { useQuery } from "@tanstack/react-query";

import { useSearchParams } from "react-router-dom";
import Search from "./../../components/ui/Search";
import { PAGE_LIMIT } from "../../utils/helper";
import { getArticles } from "../../lib/apiArticles";

export function useArticles() {
  const [searchParams] = useSearchParams();

  // pages
  const page = Number(searchParams.get("page") || 1);
  const limit = Number(searchParams.get("limit") || 10);

  // sortBy
  const sortByRaw = searchParams.get("sortBy") || "createdAt-desc";
  const [field, direction] = sortByRaw.split("-");

  // filter
  const filterValue = searchParams.get("active") || "";

  // search
  const search = searchParams.get("search") || "";

  const query = useQuery({
    queryKey: ["articles", page, limit, search, field, direction, filterValue],
    queryFn: () =>
      getArticles({
        page,
        limit,
        search,
        sortBy: { field, direction },
        filter: { field: "active", value: filterValue },
      }),

    // Transform data ONCE (memoized internally by React Query)
    select: (data) => {
      return {
        articles: data?.doc ?? [],
        page: data?.page ?? 1,
        totalCount: data?.totalCount ?? 0,
        totalPages: data?.totalPages ?? 1,
      };
    },

    //  Prevent unnecessary refetches
    staleTime: 1000 * 60 * 5, // 5 mins

    // Keep previous data during refetch (smooth UI)
    placeholderData: (prev) => prev,

    keepPreviousData: true,
  });

  return {
    articles: query.data?.articles,
    currentPage: query.data?.page,
    totalPages: query.data?.totalPages,
    totalCount: query.data?.totalCount,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
  };
}
