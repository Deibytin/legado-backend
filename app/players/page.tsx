"use client";

import { useCallback, useEffect, useId, useState } from "react";
import {
  playerService,
  Player,
  CreatePlayerPayload,
  UpdatePlayerPayload,
} from "@/services/playerService";
import { teamService, Team } from "@/services/teamService";
import PlayersTable from "@/components/tables/PlayersTable";
import PlayerForm from "@/components/forms/PlayerForm";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ToastContainer, { ToastMessage } from "@/components/ui/Toast";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function useToasts() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const baseId = useId();
  let counter = 0;

  const push = useCallback(
    (type: ToastMessage["type"], message: string) => {
      const id = `${baseId}-${Date.now()}-${counter++}`;
      setToasts((prev) => [...prev, { id, type, message }]);
    },
    [baseId],
  );

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, push, dismiss };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const PAGE_SIZE = 10;

export default function PlayersPage() {
  const { toasts, push, dismiss } = useToasts();

  // Data
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoadingPlayers, setIsLoadingPlayers] = useState(true);
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  // Filters
  const [filterTeamId, setFilterTeamId] = useState("");
  const [filterPosition, setFilterPosition] = useState("");

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete state
  const [deletingPlayer, setDeletingPlayer] = useState<Player | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ---------------------------------------------------------------------------
  // Data fetching
  // ---------------------------------------------------------------------------

  const fetchPlayers = useCallback(
    async (page: number) => {
      setIsLoadingPlayers(true);
      try {
        const result = await playerService.list({ page, limit: PAGE_SIZE });
        setPlayers(result.data);
        setTotalPlayers(result.meta.total);
        setTotalPages(result.meta.totalPages);
        setCurrentPage(result.meta.page);
      } catch (err) {
        push("error", err instanceof Error ? err.message : "Error al cargar jugadores.");
      } finally {
        setIsLoadingPlayers(false);
      }
    },
    [push],
  );

  const fetchTeams = useCallback(async () => {
    try {
      const data = await teamService.list();
      setTeams(data);
    } catch {
      // Non-critical — teams are used for filters and form
    }
  }, []);

  useEffect(() => {
    fetchPlayers(1);
    fetchTeams();
  }, [fetchPlayers, fetchTeams]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function openCreate() {
    setEditingPlayer(null);
    setIsFormOpen(true);
  }

  function openEdit(player: Player) {
    setEditingPlayer(player);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingPlayer(null);
  }

  async function handleSubmit(payload: CreatePlayerPayload | UpdatePlayerPayload) {
    setIsSubmitting(true);
    try {
      if (editingPlayer) {
        const updated = await playerService.update(
          editingPlayer.id,
          payload as UpdatePlayerPayload,
        );
        setPlayers((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        push("success", `Jugador "${updated.name}" actualizado correctamente.`);
      } else {
        const created = await playerService.create(payload as CreatePlayerPayload);
        // Refresh page 1 to include the new player
        await fetchPlayers(1);
        push("success", `Jugador "${created.name}" creado correctamente.`);
      }
      closeForm();
    } catch (err) {
      push("error", err instanceof Error ? err.message : "Error al guardar el jugador.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function openDelete(player: Player) {
    setDeletingPlayer(player);
  }

  function closeDelete() {
    setDeletingPlayer(null);
  }

  async function handleDelete() {
    if (!deletingPlayer) return;
    setIsDeleting(true);
    try {
      await playerService.remove(deletingPlayer.id);
      setPlayers((prev) => prev.filter((p) => p.id !== deletingPlayer.id));
      setTotalPlayers((prev) => prev - 1);
      push("success", `Jugador "${deletingPlayer.name}" eliminado.`);
      closeDelete();
    } catch (err) {
      push("error", err instanceof Error ? err.message : "Error al eliminar el jugador.");
    } finally {
      setIsDeleting(false);
    }
  }

  function handlePageChange(page: number) {
    fetchPlayers(page);
    setFilterTeamId("");
    setFilterPosition("");
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Jugadores</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Gestiona el roster de jugadores de todos los equipos.
                </p>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Nuevo jugador
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <StatCard
              label="Total de jugadores"
              value={isLoadingPlayers ? "—" : String(totalPlayers)}
              icon={
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              }
              color="indigo"
            />
            <StatCard
              label="Equipos activos"
              value={String(teams.length)}
              icon={
                <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              }
              color="violet"
            />
            <StatCard
              label="Página actual"
              value={isLoadingPlayers ? "—" : `${currentPage} / ${totalPages}`}
              icon={
                <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                </svg>
              }
              color="emerald"
            />
          </div>

          <PlayersTable
            players={players}
            teams={teams}
            onEdit={openEdit}
            onDelete={openDelete}
            isLoading={isLoadingPlayers}
            filterTeamId={filterTeamId}
            filterPosition={filterPosition}
            onFilterTeamChange={setFilterTeamId}
            onFilterPositionChange={setFilterPosition}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalPlayers={totalPlayers}
          />
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingPlayer ? "Editar jugador" : "Nuevo jugador"}
        size="md"
      >
        <PlayerForm
          initialData={editingPlayer}
          teams={teams}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deletingPlayer}
        title="Eliminar jugador"
        description={
          deletingPlayer
            ? `¿Estás seguro de que deseas eliminar a "${deletingPlayer.name}"? Esta acción no se puede deshacer.`
            : ""
        }
        onConfirm={handleDelete}
        onCancel={closeDelete}
        isLoading={isDeleting}
      />

      {/* Toasts */}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Stat Card
// ---------------------------------------------------------------------------

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: "indigo" | "violet" | "emerald";
}

const colorMap = {
  indigo: "bg-indigo-50 ring-indigo-100",
  violet: "bg-violet-50 ring-violet-100",
  emerald: "bg-emerald-50 ring-emerald-100",
};

function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-4 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ring-1 ${colorMap[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-gray-900 mt-0.5">{value}</p>
      </div>
    </div>
  );
}
