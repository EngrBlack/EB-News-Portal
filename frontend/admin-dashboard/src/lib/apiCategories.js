import api from "./config";

export async function getCategories({ filter, sortBy, page, search, limit }) {
  const direction = sortBy?.direction === "desc" ? "-" : "";

  const query = new URLSearchParams();

  // pagination
  if (page) query.set("page", page);
  if (limit) query.set("limit", limit);

  // sorting
  if (sortBy?.field) query.set("sort", `${direction}${sortBy.field}`);

  // filtering
  if (filter?.field && filter?.value) query.set(filter.field, filter.value);

  //  search
  if (search) query.set("search", search);

  try {
    const res = await api.get(`/categories?${query.toString()}`);
    console.log(res?.data?.data);
    //  Always normalize response here
    return (
      res.data?.data ?? {
        doc: [],
        totalCount: 0,
        totalPages: 1,
        page: 1,
      }
    );
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function getCategory(id) {
  try {
    const res = await api.get(`/categories/${id}`);
    const { data } = res.data;

    return data?.doc;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function createCategory(data) {
  try {
    const res = await api.post("/categories", data);

    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function updateCategory(id, data) {
  try {
    const res = await api.patch(`/categories/${id}`, data);
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function deleteCategory(id) {
  try {
    await api.delete(`/categories/${id}`);
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}
