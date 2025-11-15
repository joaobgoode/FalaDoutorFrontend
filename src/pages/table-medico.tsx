import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type { Medico } from "@/types/Medico"
import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { useMedico } from "@/context/MedicoContext";

export const medicos: Medico[] = [
  {
    id: "1",
    nome: "Dr. João Almeida",
    crm: "12345/SP",
    cpf: "12345678901",
    dataNascimento: "1980-04-12",
    plano: "Plano 1",
  },
  {
    id: "2",
    nome: "Dra. Marina Costa",
    crm: "67890/RJ",
    cpf: "98765432100",
    dataNascimento: "1987-11-05",
    plano: "Plano 2",
  },
  {
    id: "3",
    nome: "Dr. Felipe Barros",
    crm: "54321/MG",
    cpf: "11223344556",
    dataNascimento: "1975-02-20",
    plano: "Plano 3",
  },
  {
    id: "4",
    nome: "Dra. Camila Ribeiro",
    crm: "99887/SP",
    cpf: "55667788990",
    dataNascimento: "1990-09-15",
    plano: "Plano 1",
  },
  {
    id: "5",
    nome: "Dr. Ricardo Moreira",
    crm: "77665/RS",
    cpf: "66778899001",
    dataNascimento: "1982-03-09",
    plano: "Plano 2",
  },
  {
    id: "6",
    nome: "Dra. Ana Paula Mendes",
    crm: "33445/BA",
    cpf: "77889900112",
    dataNascimento: "1995-07-30",
    plano: "Plano 3",
  },
  {
    id: "7",
    nome: "Dr. Gustavo Freitas",
    crm: "22110/SC",
    cpf: "88990011223",
    dataNascimento: "1978-12-01",
    plano: "Plano 1",
  },
  {
    id: "8",
    nome: "Dra. Laura Carvalho",
    crm: "11009/PR",
    cpf: "99001122334",
    dataNascimento: "1986-08-19",
    plano: "Plano 2",
  },
  {
    id: "9",
    nome: "Dr. Sérgio Martins",
    crm: "55660/PE",
    cpf: "22334455667",
    dataNascimento: "1972-05-02",
    plano: "Plano 3",
  },
  {
    id: "10",
    nome: "Dra. Helena Duarte",
    crm: "88221/GO",
    cpf: "33445566778",
    dataNascimento: "1993-01-14",
    plano: "Plano 1",
  },
];

export function TableMedico() {

  const { setCurrentState } = useMenu();
  const { setCurrentMedico } = useMedico();

  function perfilMedico(medico: Medico) {
    setCurrentMedico(medico);
    setCurrentState(MenuState.PERFIL_MEDICO);
  }

  return (
    <div className="w-full max-w-5xl mx-auto mt-6">
      <Table className="w-full table-fixed border rounded-lg overflow-hidden">
        <TableHeader>
          <TableRow>
            <TableHead className="w-32 px-4">CRM</TableHead>
            <TableHead className="w-80 px-4">Nome</TableHead>
            <TableHead className="w-40 px-4">Plano</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {medicos.map((medico) => (
            <TableRow key={medico.id} className="hover:bg-muted/40" onClick={() => perfilMedico(medico)}>
              <TableCell className="font-medium px-4">{medico.crm}</TableCell>
              <TableCell className="px-4">{medico.nome}</TableCell>
              <TableCell className="px-4">{medico.plano}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
