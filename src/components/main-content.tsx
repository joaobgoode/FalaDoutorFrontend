"use client";

import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";

export default function MainContent() {
  const { currentState } = useMenu();

  const pages: Record<MenuState, React.ReactNode> = {
    [MenuState.HOME]: <h1>Home</h1>,

    [MenuState.LISTA_MEDICOS]: <h1>Lista de Médicos</h1>,
    [MenuState.NOVO_MEDICO]: <h1>Novo Médico</h1>,
    [MenuState.EDIT_MEDICO]: <h1>Editar Médico</h1>,

    [MenuState.LISTA_PACIENTES]: <h1>Lista de Pacientes</h1>,
    [MenuState.NOVO_PACIENTE]: <h1>Novo Paciente</h1>,
    [MenuState.EDIT_PACIENTE]: <h1>Editar Paciente</h1>,
  };

  return <>{pages[currentState]}</>;
}
