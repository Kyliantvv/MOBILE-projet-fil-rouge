export interface Abonnement {
  id: number;
  produit: string;
  date_debut: string;
  date_fin?: string;
  statut: 'ACTIVE' | 'PENDING' | 'CANCELLED' | 'EXPIRED';
  createdAt: string;
  user: { nom: string; email: string };
}
