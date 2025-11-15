"use client";

import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { MedicoForm } from "./form-medico";
import { PacienteForm } from "./form-paciente";
import { useMedico } from "@/context/MedicoContext";
import { usePaciente } from "@/context/PacienteContext";
import { TableMedico } from "./table-medico";
import { TablePaciente } from "./table-paciente";
import { PerfilMedico } from "./perfil-medico";
import { PerfilPaciente } from "./perfil-paciente";

export default function MainContent() {
  const { currentState } = useMenu();
  const { currentMedico } = useMedico();
  const { currentPaciente } = usePaciente();

  const pages: Record<MenuState, React.ReactNode> = {
    [MenuState.HOME]: <h1>Home</h1>,

    [MenuState.LISTA_MEDICOS]: <TableMedico />,
    [MenuState.NOVO_MEDICO]: <MedicoForm />,
    [MenuState.EDIT_MEDICO]: <MedicoForm medico={currentMedico} />,

    [MenuState.LISTA_PACIENTES]: <TablePaciente />,
    [MenuState.NOVO_PACIENTE]: <PacienteForm />,
    [MenuState.EDIT_PACIENTE]: <PacienteForm paciente={currentPaciente} />,
    [MenuState.PERFIL_MEDICO]: <PerfilMedico medico={currentMedico!} />,
    [MenuState.PERFIL_PACIENTE]: <PerfilPaciente paciente={currentPaciente!} />,
  };

  return <>{pages[currentState]}</>;
}
