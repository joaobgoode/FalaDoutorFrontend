import { useEffect, useState } from "react";
import { getMedicos } from "@/services/MedicoService";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Medico } from "@/types/Medico";
import { useMenu } from "@/context/MenuContext";
import { MenuState } from "@/types/Menu";
import { useMedico } from "@/context/MedicoContext";

export function TableMedico() {
  const { setCurrentState } = useMenu();
  const { setCurrentMedico } = useMedico();

  const [medicos, setMedicos] = useState<Medico[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await getMedicos();
        setMedicos(result);
      } catch (error: any) {
        console.error("Erro ao buscar médicos!", error);
        setMedicos([]);
      }
      setLoading(false);
    }

    load();
  }, []);

  function perfilMedico(medico: Medico) {
    setCurrentMedico(medico);
    setCurrentState(MenuState.PERFIL_MEDICO);
  }

  if (loading) {
    return <div className="text-center mt-6">Carregando médicos...</div>;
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
            <TableRow
              key={medico.id}
              className="hover:bg-muted/40 cursor-pointer"
              onClick={() => perfilMedico(medico)}
            >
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
