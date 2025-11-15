"use client";

import { createContext, useContext, useState } from "react";
import type { Paciente } from "@/types/Paciente";

type PacienteContextType = {
  currentPaciente: Paciente | undefined;
  setCurrentPaciente: React.Dispatch<React.SetStateAction<Paciente | undefined>>;
};

const PacienteContext = createContext<PacienteContextType | null>(null);

export function PacienteProvider({ children }: { children: React.ReactNode }) {
  const [currentPaciente, setCurrentPaciente] = useState<Paciente | undefined>(undefined);

  return (
    <PacienteContext.Provider value={{ currentPaciente, setCurrentPaciente }}>
      {children}
    </PacienteContext.Provider>
  );
}

export function usePaciente() {
  const ctx = useContext(PacienteContext);
  if (!ctx) {
    throw new Error("usePaciente must be used inside <PacienteProvider>");
  }
  return ctx;
}
