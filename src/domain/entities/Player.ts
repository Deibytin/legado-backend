export interface Player {
  id: string;
  name: string;
  position: string;
  number: number | null;
  nationality: string | null;
  birthDate: Date;
  teamId: string;
  createdAt: Date;
}
