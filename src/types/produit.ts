import { Categorie } from './categorie';

export interface Produit {
  id: number;
  nom: string;
  description: string;
  prix: string;
  prixAnnuel?: string;
  produit_img?: string;
  isSubscription: boolean;
  descriptionDetaillee?: string;
  categorie?: Categorie;
}
