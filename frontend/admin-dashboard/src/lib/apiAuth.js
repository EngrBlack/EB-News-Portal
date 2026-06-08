import api from "./config";

export async function signup(data) {
  try {
    const res = await api.post("/users/signup", data);
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    // console.log(err.response.data.status);
    throw err?.response?.data?.message;
  }
}

export async function login(data) {
  try {
    const res = await api.post("/users/login", data);
    return res.data;
  } catch (err) {
    throw err?.response?.data?.message;
  }
}

export async function logout() {
  try {
    await api.get("/users/logout");
    return null;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw (
      err?.response?.data?.message ||
      "Something went wrong. Please reload the page and Try again"
    );
  }
}

export async function getCurrentUser() {
  try {
    const res = await api.get("/users/me");
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function updateCurrentUserData(data) {
  try {
    const res = await api.patch("/users/update-me", data);
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}
export async function updateCurrentUserPassword(data) {
  try {
    const res = await api.patch("/users/update-my-password", data);
    console.log(res.data);
    return res.data;
  } catch (err) {
    console.error(err?.response?.data?.message);
    throw err?.response?.data?.message;
  }
}

export async function forgotPassword(data) {
  try {
    const res = await api.post("/users/forgot-password", data);
    return res.data;
  } catch (err) {
    console.log(err.response.data.message);
    throw err?.response?.data?.message;
  }
}
