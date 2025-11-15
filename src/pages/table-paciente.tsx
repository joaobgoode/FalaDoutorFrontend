import { useEffect, useState } from "react";
import { getPacientes } from "@/services/PacienteService";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Paciente } from "@/types/Paciente";
import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { usePaciente } from "@/context/PacienteContext";

export function TablePaciente() {
  const { setCurrentState } = useMenu();
  const { setCurrentPaciente } = usePaciente();

  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await getPacientes();
        setPacientes(result);
      } catch (error: any) {
        console.error("Erro ao buscar pacientes!", error);
        setPacientes([]);
      }
      setLoading(false);
    }

    load();
  }, []);

  function perfilPaciente(paciente: Paciente) {
    setCurrentPaciente(paciente);
    setCurrentState(MenuState.PERFIL_PACIENTE);
  }

  if (loading) {
    return <div className="text-center mt-6">Carregando pacientes...</div>;
  }

  return (
    <div className="w-full max-w-5xl mx-auto mt-6">
      <Table className="w-full table-fixed border rounded-lg overflow-hidden">
        <TableHeader>
          <TableRow>
            <TableHead className="w-80 px-4">Nome</TableHead>
            <TableHead className="w-40 px-4">Plano</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {pacientes.map((paciente) => (
            <TableRow
              key={paciente.id}
              className="hover:bg-muted/40 cursor-pointer"
              onClick={() => perfilPaciente(paciente)}
            >
              <TableCell className="px-4">{paciente.nome}</TableCell>
              <TableCell className="px-4">{paciente.plano}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
