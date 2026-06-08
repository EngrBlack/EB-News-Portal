import api from "./config";

export async function getAllUsers({ filter, page, limit, sortBy, search }) {
  const direction = sortBy.direction === "desc" ? "-" : "";

  const query = new URLSearchParams();

  if (page) query.set("page", page);

  if (limit) query.set("limit", limit);

  if (search) query.set("search", search);

  if (sortBy?.field) query.set("sort", `${direction}${sortBy.field}`);

  if (filter?.field && filter?.value) query.set(filter.field, filter.value);

  try {
    const res = await api.get(`/users?${query.toString()}`);
    console.log(res.data?.data);
    return res.data?.data;
  } catch (err) {
    console.error(err.response.data.message);
    throw err?.response?.data?.message;
  }
}

export async function deleteUser(id) {
  try {
    await api.delete(`/users/${id}`);
    return null;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function updateUser(id, data) {
  try {
    const res = await api.patch(`/users/${id}`, data);

    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}
