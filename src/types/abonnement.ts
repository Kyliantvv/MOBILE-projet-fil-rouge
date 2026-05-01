import { Produit } from './produit';

export interface Abonnement {
  id: number;
  produit: Produit;
  dateDebut: string;
  dateFin?: string;
  statut: 'actif' | 'suspendu' | 'resilie';
  periodicite: 'mensuel' | 'annuel';
  prixPaye: number;
}
