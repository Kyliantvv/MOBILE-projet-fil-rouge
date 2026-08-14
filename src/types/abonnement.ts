export interface AbonnementProduit {
  id: number;
  nom: string;
  prix: string;
  actif?: boolean;
}

export interface Abonnement {
  id: number;
  /** Sérialisé en objet imbriqué (groupe abo:read), IRI en repli. */
  produit: AbonnementProduit | string | null;
  date_debut: string;
  date_fin?: string | null;
  statut: string;
  createdAt: string;
  user?: string | { nom: string; email: string };
}
