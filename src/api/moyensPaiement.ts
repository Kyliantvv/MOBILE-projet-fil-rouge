import client from './client';
import { HydraCollection } from '@/types/api';

export interface MoyenPaiement {
  id: number;
  dernierChiffres: string;
  expiration: string;
  type: string;
}

export const getMoyensPaiement = async (): Promise<MoyenPaiement[]> => {
  const { data } = await client.get<HydraCollection<MoyenPaiement>>('/moyens_paiements');
  return data['hydra:member'];
};

export const deleteMoyenPaiement = async (id: number): Promise<void> => {
  await client.delete(`/moyens_paiements/${id}`);
};
