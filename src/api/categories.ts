import client from './client';
import { Categorie } from '@/types/categorie';
import { HydraCollection } from '@/types/api';

export const getCategories = async (): Promise<Categorie[]> => {
  const { data } = await client.get<HydraCollection<Categorie>>('/categories');
  return data['hydra:member'];
};
