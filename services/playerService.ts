const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export interface Player {
  id: string;
  name: string;
  position: string;
  birthDate: string;
  teamId: string;
  createdAt: string;
  team?: {
    id: string;
    name: string;
  };
}

export interface PaginatedPlayers {
  data: Player[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreatePlayerPayload {
  name: string;
  position: string;
  birthDate: string;
  teamId: string;
}

export interface UpdatePlayerPayload {
  name?: string;
  position?: string;
  birthDate?: string;
  teamId?: string;
}

export interface PlayerFilters {
  page?: number;
  limit?: number;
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
  return body as T;
}

export const playerService = {
  async list(filters: PlayerFilters = {}): Promise<PaginatedPlayers> {
    const params = new URLSearchParams();
    if (filters.page) params.set("page", String(filters.page));
    if (filters.limit) params.set("limit", String(filters.limit));

    const res = await fetch(`${API_URL}/players?${params.toString()}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<PaginatedPlayers>(res);
  },

  async get(id: string): Promise<Player> {
    const res = await fetch(`${API_URL}/players/${id}`, {
      headers: getAuthHeaders(),
    });
    const body = await handleResponse<{ data: Player }>(res);
    return body.data;
  },

  async create(payload: CreatePlayerPayload): Promise<Player> {
    const res = await fetch(`${API_URL}/players`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await handleResponse<{ data: Player }>(res);
    return body.data;
  },

  async update(id: string, payload: UpdatePlayerPayload): Promise<Player> {
    const res = await fetch(`${API_URL}/players/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const body = await handleResponse<{ data: Player }>(res);
    return body.data;
  },

  async remove(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/players/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return handleResponse<void>(res);
  },
};
