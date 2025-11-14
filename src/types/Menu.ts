export const MenuState = {
  HOME: "HOME",
  LISTA_MEDICOS: "LISTA_MEDICOS",
  NOVO_MEDICO: "NOVO_MEDICO",
  EDIT_MEDICO: "EDIT_MEDICO",
  LISTA_PACIENTES: "LISTA_PACIENTES",
  NOVO_PACIENTE: "NOVO_PACIENTE",
  EDIT_PACIENTE: "EDIT_PACIENTE",
} as const;

export type MenuState = typeof MenuState[keyof typeof MenuState];
