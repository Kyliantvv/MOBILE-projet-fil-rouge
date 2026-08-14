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

/** Correspond au groupe de dénormalisation `order:write` cote API Platform. */
export interface CommandePayload {
  adresse: string;
  ligneCommandes: {
    produit: string;
    quantite: number;
    isAnnual: boolean;
  }[];
}

export interface CartItem {
  produit: Produit;
  quantite: number;
  periodicite: 'mensuel' | 'annuel';
}
