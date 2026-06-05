import { Player } from "../entities/Player";

export interface CreatePlayerInput {
  name: string;
  position: string;
  number?: number | null;
  nationality?: string | null;
  birthDate: Date;
  teamId: string;
}

export interface UpdatePlayerInput {
  name?: string;
  position?: string;
  number?: number | null;
  nationality?: string | null;
  birthDate?: Date;
  teamId?: string;
}

export interface PaginatedPlayersInput {
  page: number;
  limit: number;
}

export interface PaginatedPlayersResult {
  data: Player[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PlayerRepository {
  create(input: CreatePlayerInput): Promise<Player>;
  findAll(input: PaginatedPlayersInput): Promise<PaginatedPlayersResult>;
  findRecent(limit: number): Promise<Player[]>;
  findById(id: string): Promise<Player | null>;
  update(id: string, input: UpdatePlayerInput): Promise<Player>;
  delete(id: string): Promise<void>;
  count(): Promise<number>;
}
