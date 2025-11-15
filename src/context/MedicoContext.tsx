"use client";

import { createContext, useContext, useState } from "react";
import type { Medico } from "@/types/Medico";

type MedicoContextType = {
  currentMedico: Medico | undefined;
  setCurrentMedico: React.Dispatch<React.SetStateAction<Medico | undefined>>;
};

const MedicoContext = createContext<MedicoContextType | null>(null);

export function MedicoProvider({ children }: { children: React.ReactNode }) {
  const [currentMedico, setCurrentMedico] = useState<Medico | undefined>(undefined);

  return (
    <MedicoContext.Provider value={{ currentMedico, setCurrentMedico }}>
      {children}
    </MedicoContext.Provider>
  );
}

export function useMedico() {
  const ctx = useContext(MedicoContext);
  if (!ctx) {
    throw new Error("useMedico must be used inside <MedicoProvider>");
  }
  return ctx;
}
