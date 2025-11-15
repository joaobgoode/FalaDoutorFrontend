"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Pencil, Trash } from "lucide-react";

import type { Paciente } from "@/types/Paciente";

import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";

type Props = {
  paciente: Paciente;
};

export function PerfilPaciente({ paciente }: Props) {

  const { setCurrentState } = useMenu();

  const inicial = paciente.nome.charAt(0).toUpperCase();

  function formatarData(data: string) {
    const partes = data.includes("/")
      ? data.split("/")
      : data.split("-").reverse();

    return `${partes[0]}/${partes[1]}/${partes[2]}`;
  }

  function onEdit(paciente: Paciente) {
    setCurrentState(MenuState.EDIT_PACIENTE);
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <Card className="border shadow-md">
        <CardHeader className="flex flex-col items-center gap-4">
          <Avatar className="h-24 w-24 text-3xl">
            <AvatarFallback>{inicial}</AvatarFallback>
          </Avatar>

          <h1 className="text-3xl font-bold">{paciente.nome}</h1>

          <div className="flex gap-4 mt-4">
            <Button
              onClick={() => onEdit(paciente)}
              variant="default"
              className="flex gap-2"
            >
              <Pencil size={16} /> Editar
            </Button>

            <Button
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
              <p>{paciente.nome}</p>
            </div>

            <div>
              <span className="font-semibold">CPF:</span>
              <p>{paciente.cpf}</p>
            </div>

            <div>
              <span className="font-semibold">Data de Nascimento:</span>
              <p>{formatarData(paciente.dataNascimento)}</p>
            </div>

            <div>
              <span className="font-semibold">Plano:</span>
              <p>{paciente.plano}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
