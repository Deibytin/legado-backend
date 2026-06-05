const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export interface Coach {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "COACH" | "PLAYER";
}

function getAuthHeaders(): HeadersInit {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.message ?? `Request failed with status ${res.status}`);
  }
  const body = await res.json();
  return (body.data ?? body) as T;
}

export const userService = {
  async listCoaches(): Promise<Coach[]> {
    const res = await fetch(`${API_URL}/users?role=COACH`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Coach[]>(res);
  },
};
