import client from './client';
import { Commande, CommandePayload } from '@/types/commande';
import { HydraCollection } from '@/types/api';

export const getCommandes = async (): Promise<Commande[]> => {
  const { data } = await client.get<HydraCollection<Commande>>('/commandes');
  return data['hydra:member'];
};

export const createCommande = async (payload: CommandePayload): Promise<Commande> => {
  const { data } = await client.post<Commande>('/commandes', payload);
  return data;
};
