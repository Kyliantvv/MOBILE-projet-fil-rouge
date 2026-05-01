import client from './client';
import { Produit } from '@/types/produit';
import { HydraCollection } from '@/types/api';

export const getProduits = async (categorieId?: number): Promise<Produit[]> => {
  const params = categorieId ? { 'categorie.id': categorieId } : {};
  const { data } = await client.get<HydraCollection<Produit>>('/produits', { params });
  return data['hydra:member'];
};

export const getProduit = async (id: number): Promise<Produit> => {
  const { data } = await client.get<Produit>(`/produits/${id}`);
  return data;
};
