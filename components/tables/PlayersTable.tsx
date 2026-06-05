"use client";

import { Player } from "@/services/playerService";
import { Team } from "@/services/teamService";

interface PlayersTableProps {
  players: Player[];
  teams: Team[];
  onEdit: (player: Player) => void;
  onDelete: (player: Player) => void;
  isLoading?: boolean;
  // Filters
  filterTeamId: string;
  filterPosition: string;
  onFilterTeamChange: (teamId: string) => void;
  onFilterPositionChange: (position: string) => void;
  // Pagination
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalPlayers: number;
}

function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 bg-gray-100 rounded-lg animate-pulse" style={{ width: `${50 + i * 8}%` }} />
        </td>
      ))}
    </tr>
  );
}

function EmptyState() {
  return (
    <tr>
      <td colSpan={6} className="px-6 py-16 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
            <svg className="w-7 h-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Sin jugadores registrados</p>
            <p className="text-xs text-gray-500 mt-0.5">Crea el primer jugador usando el botón de arriba.</p>
          </div>
        </div>
      </td>
    </tr>
  );
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function calculateAge(birthDateStr: string): number {
  const birth = new Date(birthDateStr);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

const positionColors: Record<string, string> = {
  Base: "bg-blue-100 text-blue-700",
  Escolta: "bg-indigo-100 text-indigo-700",
  Alero: "bg-violet-100 text-violet-700",
  "Ala-Pívot": "bg-purple-100 text-purple-700",
  Pívot: "bg-fuchsia-100 text-fuchsia-700",
  Portero: "bg-emerald-100 text-emerald-700",
  Defensa: "bg-teal-100 text-teal-700",
  Centrocampista: "bg-cyan-100 text-cyan-700",
  Delantero: "bg-orange-100 text-orange-700",
  Lateral: "bg-amber-100 text-amber-700",
  Extremo: "bg-yellow-100 text-yellow-700",
  Mediapunta: "bg-lime-100 text-lime-700",
};

function PositionBadge({ position }: { position: string }) {
  const color = positionColors[position] ?? "bg-gray-100 text-gray-600";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {position}
    </span>
  );
}

function PlayerAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
      {initials}
    </div>
  );
}

export default function PlayersTable({
  players,
  teams,
  onEdit,
  onDelete,
  isLoading = false,
  filterTeamId,
  filterPosition,
  onFilterTeamChange,
  onFilterPositionChange,
  currentPage,
  totalPages,
  onPageChange,
  totalPlayers,
}: PlayersTableProps) {
  // Derive unique positions from current players for filter
  const uniquePositions = Array.from(new Set(players.map((p) => p.position))).sort();

  const teamMap = new Map(teams.map((t) => [t.id, t.name]));

  // Client-side filtering
  const filtered = players.filter((p) => {
    const teamMatch = !filterTeamId || p.teamId === filterTeamId;
    const posMatch = !filterPosition || p.position === filterPosition;
    return teamMatch && posMatch;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <select
            value={filterTeamId}
            onChange={(e) => onFilterTeamChange(e.target.value)}
            className="pl-3.5 pr-8 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 appearance-none cursor-pointer"
          >
            <option value="">Todos los equipos</option>
            {teams.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <div className="relative">
          <select
            value={filterPosition}
            onChange={(e) => onFilterPositionChange(e.target.value)}
            className="pl-3.5 pr-8 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 appearance-none cursor-pointer"
          >
            <option value="">Todas las posiciones</option>
            {uniquePositions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {(filterTeamId || filterPosition) && (
          <button
            onClick={() => {
              onFilterTeamChange("");
              onFilterPositionChange("");
            }}
            className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/80">
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Jugador
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Posición
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Equipo
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Nacimiento
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Edad
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
              ) : filtered.length === 0 ? (
                <EmptyState />
              ) : (
                filtered.map((player) => (
                  <tr
                    key={player.id}
                    className="hover:bg-gray-50/60 transition-colors group"
                  >
                    {/* Player */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <PlayerAvatar name={player.name} />
                        <div>
                          <p className="font-medium text-gray-900">{player.name}</p>
                          <p className="text-xs text-gray-400 font-mono mt-0.5">
                            {player.id.slice(0, 8)}…
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Position */}
                    <td className="px-5 py-4">
                      <PositionBadge position={player.position} />
                    </td>

                    {/* Team */}
                    <td className="px-5 py-4">
                      <span className="text-gray-700 font-medium">
                        {player.team?.name ?? teamMap.get(player.teamId) ?? (
                          <span className="text-gray-400 font-mono text-xs">{player.teamId.slice(0, 8)}…</span>
                        )}
                      </span>
                    </td>

                    {/* Birth date */}
                    <td className="px-5 py-4 text-gray-500 text-xs">
                      {formatDate(player.birthDate)}
                    </td>

                    {/* Age */}
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-gray-100 text-xs font-medium text-gray-600">
                        {calculateAge(player.birthDate)} años
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onEdit(player)}
                          className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="Editar jugador"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                          </svg>
                        </button>
                        <button
                          onClick={() => onDelete(player)}
                          className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Eliminar jugador"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer: count + pagination */}
        {!isLoading && totalPlayers > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs text-gray-400">
              Mostrando {filtered.length} de {totalPlayers} jugadores
              {(filterTeamId || filterPosition) && " (filtrado)"}
            </p>

            {totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                      page === currentPage
                        ? "bg-indigo-600 text-white"
                        : "text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
