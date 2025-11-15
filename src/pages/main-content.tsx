"use client";

import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { MedicoForm } from "./form-medico";
import { PacienteForm } from "./form-paciente";
import { useMedico } from "@/context/MedicoContext";
import { usePaciente } from "@/context/PacienteContext";

export default function MainContent() {
  const { currentState } = useMenu();
  const { currentMedico } = useMedico();
  const { currentPaciente } = usePaciente();

  const pages: Record<MenuState, React.ReactNode> = {
    [MenuState.HOME]: <h1>Home</h1>,

    [MenuState.LISTA_MEDICOS]: <h1>Lista de Médicos</h1>,
    [MenuState.NOVO_MEDICO]: <MedicoForm />,
    [MenuState.EDIT_MEDICO]: <MedicoForm medico={currentMedico} />,

    [MenuState.LISTA_PACIENTES]: <h1>Lista de Pacientes</h1>,
    [MenuState.NOVO_PACIENTE]: <PacienteForm />,
    [MenuState.EDIT_PACIENTE]: <PacienteForm paciente={currentPaciente} />,
  };

  return <>{pages[currentState]}</>;
}
