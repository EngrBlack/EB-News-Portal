import { useQuery } from "@tanstack/react-query";
import { getArticle } from "../../lib/apiArticles";
import { useParams } from "react-router-dom";

function useArticle() {
  const { id } = useParams();

  const { data, error, isLoading } = useQuery({
    queryKey: ["articles", id],
    queryFn: () => getArticle(id),
    retry: false,
  });

  return { article: data?.data, error, isLoading };
}

export default useArticle;
