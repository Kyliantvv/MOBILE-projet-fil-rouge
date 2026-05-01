import { Produit } from './produit';

export interface LigneCommande {
  id: number;
  produit: Produit;
  quantite: number;
  prixUnitaire: number;
  periodicite: 'mensuel' | 'annuel';
}

export interface Commande {
  id: number;
  dateCommande: string;
  statut: 'en_attente' | 'validee' | 'annulee';
  total: number;
  lignesCommande: LigneCommande[];
}

export interface CommandePayload {
  lignes: {
    produit: string;
    quantite: number;
    periodicite: 'mensuel' | 'annuel';
  }[];
  moyenPaiement?: string;
}

export interface CartItem {
  produit: Produit;
  quantite: number;
  periodicite: 'mensuel' | 'annuel';
}
