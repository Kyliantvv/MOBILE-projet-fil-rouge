import client from './client';
import { Adresse, AdressePayload } from '@/types/adresse';

export const getAdresses = async (): Promise<Adresse[]> => {
  const { data } = await client.get<Adresse[]>('/account/adresses');
  return data;
};

export const createAdresse = async (payload: AdressePayload): Promise<Adresse> => {
  const { data } = await client.post<Adresse>('/account/adresses', payload);
  return data;
};

export const updateAdresse = async (id: number, payload: AdressePayload): Promise<Adresse> => {
  const { data } = await client.patch<Adresse>(`/account/adresses/${id}`, payload);
  return data;
};

export const deleteAdresse = async (id: number): Promise<void> => {
  await client.delete(`/account/adresses/${id}`);
};
