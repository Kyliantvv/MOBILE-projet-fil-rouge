import { Categorie } from './categorie';

export interface Produit {
  id: number;
  nom: string;
  description: string;
  prixMensuel: number;
  prixAnnuel: number;
  categorie?: Categorie;
  image?: string;
  caracteristiques?: string[];
  isActive: boolean;
}
