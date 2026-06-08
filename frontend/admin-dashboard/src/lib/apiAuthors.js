import api from "./config";

export async function getAllAuthors({ filter, page, limit, sortBy, search }) {
  const direction = sortBy.direction === "desc" ? "-" : "";

  const query = new URLSearchParams();

  if (page) query.set("page", page);

  if (limit) query.set("limit", limit);

  if (search) query.set("search", search);

  if (sortBy?.field) query.set("sort", `${direction}${sortBy.field}`);

  if (filter?.field && filter?.value) query.set(filter.field, filter.value);

  try {
    const res = await api.get(`/authors?${query.toString()}`);

    console.log(res.data?.data);
    return res.data?.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function deactivateAuthor(id) {
  try {
    await api.patch(`/authors/${id}/deactivate`);
    return null;
  } catch (err) {
    console.log(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function restoreAuthor(id) {
  try {
    await api.patch(`/authors/${id}/restore`);
    return null;
  } catch (err) {
    console.log(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}
