"use client";

import { useEffect, useState } from "react";
import { Player, CreatePlayerPayload, UpdatePlayerPayload } from "@/services/playerService";
import { Team } from "@/services/teamService";

const POSITIONS = [
  "Base",
  "Escolta",
  "Alero",
  "Ala-Pívot",
  "Pívot",
  "Portero",
  "Defensa",
  "Centrocampista",
  "Delantero",
  "Lateral",
  "Extremo",
  "Mediapunta",
  "Líbero",
  "Receptor",
  "Opuesto",
  "Colocador",
  "Atacante",
  "Bloqueador",
];

interface PlayerFormProps {
  initialData?: Player | null;
  teams: Team[];
  onSubmit: (payload: CreatePlayerPayload | UpdatePlayerPayload) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

interface FormErrors {
  name?: string;
  position?: string;
  birthDate?: string;
  teamId?: string;
}

function toInputDate(dateStr: string): string {
  if (!dateStr) return "";
  return dateStr.split("T")[0];
}

export default function PlayerForm({
  initialData,
  teams,
  onSubmit,
  onCancel,
  isLoading = false,
}: PlayerFormProps) {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [customPosition, setCustomPosition] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [teamId, setTeamId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const isCustomPosition = position === "__custom__";

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      const knownPos = POSITIONS.includes(initialData.position);
      setPosition(knownPos ? initialData.position : "__custom__");
      setCustomPosition(knownPos ? "" : initialData.position);
      setBirthDate(toInputDate(initialData.birthDate));
      setTeamId(initialData.teamId);
    } else {
      setName("");
      setPosition("");
      setCustomPosition("");
      setBirthDate("");
      setTeamId("");
    }
    setErrors({});
  }, [initialData]);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    const finalPosition = isCustomPosition ? customPosition.trim() : position;

    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres.";
    }
    if (!finalPosition || finalPosition.length < 2) {
      newErrors.position = "Selecciona o escribe una posición válida.";
    }
    if (!birthDate) {
      newErrors.birthDate = "La fecha de nacimiento es obligatoria.";
    } else {
      const d = new Date(birthDate);
      const now = new Date();
      if (isNaN(d.getTime()) || d >= now) {
        newErrors.birthDate = "La fecha debe ser válida y anterior a hoy.";
      }
    }
    if (!teamId) {
      newErrors.teamId = "Debes seleccionar un equipo.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const finalPosition = isCustomPosition ? customPosition.trim() : position;
    await onSubmit({
      name: name.trim(),
      position: finalPosition,
      birthDate,
      teamId,
    });
  }

  const inputBase =
    "w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-all";
  const inputNormal =
    "border-gray-200 bg-gray-50 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:bg-white";
  const inputError =
    "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="player-name" className="block text-sm font-medium text-gray-700 mb-1.5">
          Nombre completo <span className="text-red-500">*</span>
        </label>
        <input
          id="player-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. Carlos Rodríguez"
          className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
        />
        {errors.name && <FieldError message={errors.name} />}
      </div>

      {/* Position */}
      <div>
        <label htmlFor="player-position" className="block text-sm font-medium text-gray-700 mb-1.5">
          Posición <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            id="player-position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className={`${inputBase} appearance-none ${errors.position ? inputError : inputNormal}`}
          >
            <option value="">Seleccionar posición…</option>
            {POSITIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
            <option value="__custom__">Otra posición…</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {isCustomPosition && (
          <input
            type="text"
            value={customPosition}
            onChange={(e) => setCustomPosition(e.target.value)}
            placeholder="Escribe la posición…"
            className={`mt-2 ${inputBase} ${errors.position ? inputError : inputNormal}`}
          />
        )}
        {errors.position && <FieldError message={errors.position} />}
      </div>

      {/* Birth Date */}
      <div>
        <label htmlFor="player-birth" className="block text-sm font-medium text-gray-700 mb-1.5">
          Fecha de nacimiento <span className="text-red-500">*</span>
        </label>
        <input
          id="player-birth"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          max={new Date().toISOString().split("T")[0]}
          className={`${inputBase} ${errors.birthDate ? inputError : inputNormal}`}
        />
        {errors.birthDate && <FieldError message={errors.birthDate} />}
      </div>

      {/* Team */}
      <div>
        <label htmlFor="player-team" className="block text-sm font-medium text-gray-700 mb-1.5">
          Equipo <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            id="player-team"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className={`${inputBase} appearance-none ${errors.teamId ? inputError : inputNormal}`}
          >
            <option value="">Seleccionar equipo…</option>
            {teams.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {errors.teamId && <FieldError message={errors.teamId} />}
        {teams.length === 0 && (
          <p className="mt-1.5 text-xs text-amber-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            No hay equipos disponibles. Crea un equipo primero.
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoading && (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
          {initialData ? "Guardar cambios" : "Crear jugador"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
      <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {message}
    </p>
  );
}
