import { Produit } from '@/types/produit';
import { CartItem } from '@/types/commande';

/**
 * Prix facturé pour une unité, aligné sur OrderProcessor::process côté backend :
 * annuel = prixAnnuel plein (pas de mensualisation), mensuel = prix.
 */
export const getUnitPrice = (produit: Produit, periodicite: 'mensuel' | 'annuel'): number => {
  const mensuel = parseFloat(produit.prix) || 0;
  if (periodicite === 'mensuel') return mensuel;
  const annuel = produit.prixAnnuel ? parseFloat(produit.prixAnnuel) : NaN;
  return Number.isFinite(annuel) ? annuel : mensuel * 12;
};

export const getLineTotal = (item: CartItem): number =>
  getUnitPrice(item.produit, item.periodicite) * item.quantite;

export const getPeriodiciteLabel = (periodicite: 'mensuel' | 'annuel'): string =>
  periodicite === 'mensuel' ? '/ mois' : '/ an';
