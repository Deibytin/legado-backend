import { Team } from "../entities/Team";

export interface CreateTeamInput {
  name: string;
  city?: string | null;
  founded?: number | null;
  coachId: string;
}

export interface UpdateTeamInput {
  name?: string;
  city?: string | null;
  founded?: number | null;
  coachId?: string;
}

export interface TeamRepository {
  create(input: CreateTeamInput): Promise<Team>;
  findAll(): Promise<Team[]>;
  findById(id: string): Promise<Team | null>;
  update(id: string, input: UpdateTeamInput): Promise<Team>;
  delete(id: string): Promise<void>;
  count(): Promise<number>;
}
