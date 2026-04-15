const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const request = async (endpoint, options = {}, token) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

export const register = (payload) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const login = (payload) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getTasks = (token) => request("/tasks", {}, token);

export const createTask = (payload, token) =>
  request(
    "/tasks",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    token
  );

export const updateTask = (id, payload, token) =>
  request(
    `/tasks/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
    token
  );

export const deleteTask = (id, token) =>
  request(
    `/tasks/${id}`,
    {
      method: "DELETE",
    },
    token
  );
