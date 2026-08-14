import client from './client';
import { CommandeCompte, PasswordPayload } from '@/types/account';

export const getMesCommandes = async (): Promise<CommandeCompte[]> => {
  const { data } = await client.get<CommandeCompte[]>('/account/commandes');
  return data;
};

export const updatePassword = async (payload: PasswordPayload): Promise<void> => {
  await client.patch('/account/password', payload);
};
