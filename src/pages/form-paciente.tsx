"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { createPaciente, updatePaciente } from "@/services/PacienteService";

import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { ChevronDownIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import type { Paciente } from "@/types/Paciente";
import { useMenu } from '../context/MenuContext'
import { MenuState } from "../types/Menu";
import { usePaciente } from "../context/PacienteContext";

type Props = {
  paciente?: Paciente;
};

export function PacienteForm({ paciente }: Props) {
  const planos = ["Plano 1", "Plano 2", "Plano 3"];

  const { setCurrentState } = useMenu();
  const { setCurrentPaciente } = usePaciente();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [plano, setPlano] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (paciente) {
      setNome(paciente.nome);
      setCpf(paciente.cpf);
      setPlano(paciente.plano);

      const data = new Date(paciente.nascimento);
      setDate(data);

      const partes = paciente.nascimento.split("/");
      if (partes.length === 3) {
        const d = new Date(
          Number(partes[2]),
          Number(partes[1]) - 1,
          Number(partes[0])
        );
        setDate(d);
      }
    }
  }, [paciente]);

  function handleCancel() {
    setCurrentState(MenuState.PERFIL_PACIENTE);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const dados: Paciente = {
      id: paciente?.id ?? crypto.randomUUID(),
      nome,
      cpf,
      nascimento: date ? date.toISOString() : "",
      plano,
    };

    if (paciente) {
      try {
        const result = await updatePaciente(paciente.id, dados);
        setCurrentState(MenuState.PERFIL_PACIENTE);
        setCurrentPaciente(result);
      } catch (error: any) {
        console.error("Erro ao atualizar médico!", error);
        alert("Erro ao atualizar médico!");
      }
    } else {
      try {
        const result = await createPaciente(dados);
        setCurrentState(MenuState.PERFIL_PACIENTE);
        setCurrentPaciente(result);
      } catch (error: any) {
        console.error("Erro ao criar médico!", error);
        alert("Erro ao criar médico!");
      }
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-8">
      <form className="space-y-8" onSubmit={handleSubmit}>
        <FieldSet>
          <FieldLegend>{paciente ? "Editar Paciente" : "Novo Paciente"}</FieldLegend>

          <div className="space-y-6">
            <Field>
              <FieldLabel htmlFor="nome">Nome Completo</FieldLabel>
              <Input
                id="nome"
                placeholder="Nome Completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="cpf">CPF</FieldLabel>
              <Input
                id="cpf"
                placeholder="12345678910"
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                inputMode="numeric"
              />
              <FieldDescription>
                Forneça o CPF do paciente, apenas números.
              </FieldDescription>
            </Field>

            <div className="grid grid-cols-3 gap-4">
              <Field>
                <FieldLabel htmlFor="nascimento">Data de Nascimento</FieldLabel>

                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      id="date"
                      className="w-48 justify-between font-normal"
                    >
                      {date
                        ? date.toLocaleDateString("pt-BR")
                        : "Selecione a data"}
                      <ChevronDownIcon />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto overflow-hidden p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(d) => {
                        setDate(d);
                        setOpen(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="plano">Plano</FieldLabel>
              <Select key={plano} value={plano} onValueChange={setPlano}>
                <SelectTrigger id="plano">
                  <SelectValue placeholder="Selecione o plano" />
                </SelectTrigger>
                <SelectContent>
                  {planos.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
        </FieldSet>


        <div className="flex gap-4">
          <Button type="submit" onClick={handleSubmit}>
            {paciente ? "Salvar alterações" : "Criar"}
          </Button>

          {paciente &&
            <Button variant="outline" type="button" onClick={handleCancel}>
              Cancelar
            </Button>
          }
        </div>
      </form>
    </div>
  );
}
