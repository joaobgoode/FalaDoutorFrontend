import axios from 'axios'
import type { Paciente } from "@/types/Paciente";

const API_URL = "http://localhost:3000/api/pacientes";

export async function getPacientes(): Promise<Paciente[]> {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function getPacienteById(id: string): Promise<Paciente> {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
}

export async function createPaciente(paciente: Paciente): Promise<Paciente> {
  const response = await axios.post(API_URL, paciente);
  return response.data;
}

export async function updatePaciente(
  id: string,
  paciente: Partial<Paciente>
): Promise<Paciente> {
  const response = await axios.patch(`${API_URL}/${id}`, paciente);
  return response.data;
}

export async function deletePaciente(id: string): Promise<void> {
  await axios.delete(`${API_URL}/${id}`);
}

