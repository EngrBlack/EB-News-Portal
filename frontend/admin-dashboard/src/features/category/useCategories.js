import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../lib/apiCategories";
import { useSearchParams } from "react-router-dom";

export function useCategories() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit") || 10);

  const sortByRaw = searchParams.get("sortBy") || "createdAt-desc";
  const [field, direction] = sortByRaw.split("-");

  const filterValue = searchParams.get("status") || "";
  const search = searchParams.get("search") || "";

  const query = useQuery({
    queryKey: [
      "categories",
      page,
      field,
      direction,
      filterValue,
      search,
      limit,
    ],

    queryFn: () =>
      getCategories({
        page,
        sortBy: { field, direction },
        filter: { field: "status", value: filterValue },
        search,
        limit,
      }),

    // Transform once (huge performance win)
    select: (data) => ({
      categories: data?.doc || [],
      totalCount: data?.totalCount || 0,
      totalPages: data?.totalPages || 1,
      page: data?.page || 1,
    }),

    staleTime: 1000 * 60 * 5, // 5 mins
    keepPreviousData: true, // smooth pagination
  });

  console.log(query?.data);

  return {
    categories: query.data?.categories ?? [],
    totalCount: query.data?.totalCount,
    totalPages: query.data?.totalPages ?? 1,
    currentPage: query.data?.page,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
  };
}
