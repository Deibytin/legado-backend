"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { teamService, Team, CreateTeamPayload, UpdateTeamPayload } from "@/services/teamService";
import TeamsTable from "@/components/tables/TeamsTable";
import TeamForm, { Coach } from "@/components/forms/TeamForm";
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

export default function TeamsPage() {
  const { toasts, push, dismiss } = useToasts();

  // Data
  const [teams, setTeams] = useState<Team[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [isLoadingTeams, setIsLoadingTeams] = useState(true);

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete state
  const [deletingTeam, setDeletingTeam] = useState<Team | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ---------------------------------------------------------------------------
  // Data fetching
  // ---------------------------------------------------------------------------

  const fetchTeams = useCallback(async () => {
    setIsLoadingTeams(true);
    try {
      const data = await teamService.list();
      setTeams(data);
    } catch (err) {
      push("error", err instanceof Error ? err.message : "Error al cargar equipos.");
    } finally {
      setIsLoadingTeams(false);
    }
  }, [push]);

  // Fetch coaches from the auth endpoint — we reuse the teams list to extract
  // coach info, or fall back to a dedicated users endpoint if available.
  const fetchCoaches = useCallback(async () => {
    try {
      // Try to get coaches from a /users endpoint; if it fails we'll derive
      // them from the teams already loaded.
      const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/users`, {
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (res.ok) {
        const body = await res.json();
        const users: Coach[] = body.data ?? body;
        setCoaches(users.filter((u) => u.role === "COACH" || u.role === "ADMIN"));
      }
    } catch {
      // Silently ignore — coaches list will be empty and user sees a warning
    }
  }, []);

  useEffect(() => {
    fetchTeams();
    fetchCoaches();
  }, [fetchTeams, fetchCoaches]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function openCreate() {
    setEditingTeam(null);
    setIsFormOpen(true);
  }

  function openEdit(team: Team) {
    setEditingTeam(team);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTeam(null);
  }

  async function handleSubmit(payload: CreateTeamPayload | UpdateTeamPayload) {
    setIsSubmitting(true);
    try {
      if (editingTeam) {
        const updated = await teamService.update(editingTeam.id, payload as UpdateTeamPayload);
        setTeams((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
        push("success", `Equipo "${updated.name}" actualizado correctamente.`);
      } else {
        const created = await teamService.create(payload as CreateTeamPayload);
        setTeams((prev) => [created, ...prev]);
        push("success", `Equipo "${created.name}" creado correctamente.`);
      }
      closeForm();
    } catch (err) {
      push("error", err instanceof Error ? err.message : "Error al guardar el equipo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function openDelete(team: Team) {
    setDeletingTeam(team);
  }

  function closeDelete() {
    setDeletingTeam(null);
  }

  async function handleDelete() {
    if (!deletingTeam) return;
    setIsDeleting(true);
    try {
      await teamService.remove(deletingTeam.id);
      setTeams((prev) => prev.filter((t) => t.id !== deletingTeam.id));
      push("success", `Equipo "${deletingTeam.name}" eliminado.`);
      closeDelete();
    } catch (err) {
      push("error", err instanceof Error ? err.message : "Error al eliminar el equipo.");
    } finally {
      setIsDeleting(false);
    }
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
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Equipos</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Gestiona los equipos registrados en la plataforma.
                </p>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Nuevo equipo
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <StatCard
              label="Total de equipos"
              value={isLoadingTeams ? "—" : String(teams.length)}
              icon={
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              }
              color="indigo"
            />
            <StatCard
              label="Entrenadores disponibles"
              value={String(coaches.length)}
              icon={
                <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              }
              color="violet"
            />
            <StatCard
              label="Último equipo creado"
              value={
                isLoadingTeams || teams.length === 0
                  ? "—"
                  : teams[0].name
              }
              icon={
                <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              color="emerald"
            />
          </div>

          <TeamsTable
            teams={teams}
            onEdit={openEdit}
            onDelete={openDelete}
            isLoading={isLoadingTeams}
          />
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingTeam ? "Editar equipo" : "Nuevo equipo"}
        size="md"
      >
        <TeamForm
          initialData={editingTeam}
          coaches={coaches}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deletingTeam}
        title="Eliminar equipo"
        description={
          deletingTeam
            ? `¿Estás seguro de que deseas eliminar "${deletingTeam.name}"? Esta acción no se puede deshacer.`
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
        <p className="text-xl font-bold text-gray-900 mt-0.5 truncate max-w-[160px]">{value}</p>
      </div>
    </div>
  );
}
