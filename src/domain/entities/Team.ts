export interface Team {
  id: string;
  name: string;
  city: string | null;
  founded: number | null;
  coachId: string;
  createdAt: Date;
}
