"use client";

import { deleteMedico } from "@/services/MedicoService";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Pencil, Trash } from "lucide-react";

import type { Medico } from "@/types/Medico";

import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { usePaciente } from "@/context/PacienteContext";


type Props = {
  medico: Medico;
};

export function PerfilMedico({ medico }: Props) {

  const { setCurrentState } = useMenu();
  const { setCurrentPaciente } = usePaciente();

  const inicial = medico.nome.charAt(0).toUpperCase();

  function formatarData(data: string) {
    const partes = data.substring(0, 10).split("-").reverse();

    return `${partes[0]}/${partes[1]}/${partes[2]}`;
  }

  function formatarCPF(cpf: string) {
    cpf = cpf.substring(0, 11)
    return `${cpf.substring(0, 3)}.${cpf.substring(3, 6)}.${cpf.substring(6, 9)}-${cpf.substring(9, 11)}`
  }

  function onEdit() {
    setCurrentState(MenuState.EDIT_MEDICO);
  }

  async function onDelete() {
    try {
      const response = await deleteMedico(medico.id);
      setCurrentPaciente(undefined);
      setCurrentState(MenuState.LISTA_MEDICOS);
    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro ao tentar deletar o médico.");
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <Card className="border shadow-md">
        <CardHeader className="flex flex-col items-center gap-4">
          <Avatar className="h-24 w-24 text-3xl">
            <AvatarFallback>{inicial}</AvatarFallback>
          </Avatar>

          <h1 className="text-3xl font-bold">{medico.nome}</h1>
          <p className="text-muted-foreground">CRM {medico.crm}</p>

          <div className="flex gap-4 mt-4">
            <Button
              onClick={onEdit}
              variant="default"
              className="flex gap-2"
            >
              <Pencil size={16} /> Editar
            </Button>

            <Button
              onClick={onDelete}
              variant="destructive"
              className="flex gap-2"
            >
              <Trash size={16} /> Deletar
            </Button>
          </div>
        </CardHeader>

        <Separator />

        <CardContent className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
            <div>
              <span className="font-semibold">Nome:</span>
              <p>{medico.nome}</p>
            </div>

            <div>
              <span className="font-semibold">CRM:</span>
              <p>{medico.crm}</p>
            </div>

            <div>
              <span className="font-semibold">CPF:</span>
              <p>{formatarCPF(medico.cpf)}</p>
            </div>

            <div>
              <span className="font-semibold">Data de Nascimento:</span>
              <p>{formatarData(medico.nascimento)}</p>
            </div>

            <div>
              <span className="font-semibold">Plano:</span>
              <p>{medico.plano}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
