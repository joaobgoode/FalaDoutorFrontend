import axios from 'axios'
import type { Medico } from "@/types/Medico";

const API_URL = "http://localhost:3000/api/medicos";

export async function getMedicos(): Promise<Medico[]> {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function getMedicoById(id: string): Promise<Medico> {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
}

export async function createMedico(medico: Medico): Promise<Medico> {
  const response = await axios.post(API_URL, medico);
  return response.data;
}

export async function updateMedico(
  id: string,
  medico: Partial<Medico>
): Promise<Medico> {
  const response = await axios.patch(`${API_URL}/${id}`, medico);
  return response.data;
}

export async function deleteMedico(id: string): Promise<void> {
  await axios.delete(`${API_URL}/${id}`);
}

