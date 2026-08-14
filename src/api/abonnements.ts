import client from './client';
import { Abonnement } from '@/types/abonnement';
import { HydraCollection } from '@/types/api';

export const getAbonnements = async (): Promise<Abonnement[]> => {
  const { data } = await client.get<HydraCollection<Abonnement>>('/abonnements');
  return data?.['hydra:member'] ?? [];
};
