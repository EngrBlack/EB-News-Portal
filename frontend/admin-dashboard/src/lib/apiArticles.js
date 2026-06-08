import api from "./config";

export async function getArticles({ filter, page, limit, sortBy, search }) {
  const direction = sortBy.direction === "desc" ? "-" : "";

  const query = new URLSearchParams();

  if (page) query.set("page", page);

  if (limit) query.set("limit", limit);

  if (search) query.set("search", search);

  if (sortBy?.field) query.set("sort", `${direction}${sortBy.field}`);

  if (filter?.field && filter?.value) query.set(filter.field, filter.value);

  try {
    const res = await api.get(`/articles?${query.toString()}`);
    return res.data?.data;
  } catch (err) {
    console.error(err.response.data.message);
    // console.log(err.response.data.status);
    throw err?.response?.data?.message;
  }
}

export async function getArticle(id) {
  try {
    const res = await api.get(`/articles/${id}`);

    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function createArticle(data) {
  try {
    const res = await api.post("/articles", data);

    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function updateArticle(id, data) {
  try {
    const res = await api.patch(`/articles/${id}`, data);
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function deleteArticle(id) {
  try {
    await api.delete(`/articles/${id}`);
    return null;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function getArticleStats() {
  try {
    const res = await api.get(`/articles/stats`);
    console.log(res.data?.data);
    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function getLatestArticles() {
  try {
    const res = await api.get(`/articles/latest`);

    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function getPopularArticles() {
  try {
    const res = await api.get(`/articles/popular`);

    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function getTrendingArticles() {
  try {
    const res = await api.get(`/articles/trending`);
    console.log(res.data?.data);
    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}
