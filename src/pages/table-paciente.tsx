import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useMenu } from "@/context/MenuContext";
import { usePaciente } from "@/context/PacienteContext";
import { MenuState } from "@/types/Menu";

import type { Paciente } from "@/types/Paciente"

export const pacientes: Paciente[] = [
  {
    id: "1",
    nome: "João Almeida",
    cpf: "12345678901",
    dataNascimento: "1980-04-12",
    plano: "Plano 1",
  },
  {
    id: "2",
    nome: "Marina Costa",
    cpf: "98765432100",
    dataNascimento: "1987-11-05",
    plano: "Plano 2",
  },
  {
    id: "3",
    nome: "Felipe Barros",
    cpf: "11223344556",
    dataNascimento: "1975-02-20",
    plano: "Plano 3",
  },
  {
    id: "4",
    nome: "Camila Ribeiro",
    cpf: "55667788990",
    dataNascimento: "1990-09-15",
    plano: "Plano 1",
  },
  {
    id: "5",
    nome: "Ricardo Moreira",
    cpf: "66778899001",
    dataNascimento: "1982-03-09",
    plano: "Plano 2",
  },
  {
    id: "6",
    nome: "Ana Paula Mendes",
    cpf: "77889900112",
    dataNascimento: "1995-07-30",
    plano: "Plano 3",
  },
  {
    id: "7",
    nome: "Gustavo Freitas",
    cpf: "88990011223",
    dataNascimento: "1978-12-01",
    plano: "Plano 1",
  },
  {
    id: "8",
    nome: "Laura Carvalho",
    cpf: "99001122334",
    dataNascimento: "1986-08-19",
    plano: "Plano 2",
  },
  {
    id: "9",
    nome: "Sérgio Martins",
    cpf: "22334455667",
    dataNascimento: "1972-05-02",
    plano: "Plano 3",
  },
  {
    id: "10",
    nome: "Helena Duarte",
    cpf: "33445566778",
    dataNascimento: "1993-01-14",
    plano: "Plano 1",
  },
];

export function TablePaciente() {

  const { setCurrentState } = useMenu();
  const { setCurrentPaciente } = usePaciente();

  function perfilPaciente(paciente: Paciente) {
    setCurrentPaciente(paciente);
    setCurrentState(MenuState.PERFIL_PACIENTE);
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
            <TableRow key={paciente.id} className="hover:bg-muted/40" onClick={() => perfilPaciente(paciente)}>
              <TableCell className="px-4">{paciente.nome}</TableCell>
              <TableCell className="px-4">{paciente.plano}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
