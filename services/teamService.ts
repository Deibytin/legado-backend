const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export interface Team {
  id: string;
  name: string;
  coachId: string;
  createdAt: string;
  coach?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface CreateTeamPayload {
  name: string;
  coachId: string;
}

export interface UpdateTeamPayload {
  name?: string;
  coachId?: string;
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
  if (res.status === 204) return undefined as unknown as T;
  const body = await res.json();
  return (body.data ?? body) as T;
}

export const teamService = {
  async list(): Promise<Team[]> {
    const res = await fetch(`${API_URL}/teams`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Team[]>(res);
  },

  async get(id: string): Promise<Team> {
    const res = await fetch(`${API_URL}/teams/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Team>(res);
  },

  async create(payload: CreateTeamPayload): Promise<Team> {
    const res = await fetch(`${API_URL}/teams`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse<Team>(res);
  },

  async update(id: string, payload: UpdateTeamPayload): Promise<Team> {
    const res = await fetch(`${API_URL}/teams/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse<Team>(res);
  },

  async remove(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/teams/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return handleResponse<void>(res);
  },
};
