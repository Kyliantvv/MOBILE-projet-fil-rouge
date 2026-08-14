import client from './client';
import { CartItem } from '@/types/commande';
import { getUnitPrice } from '@/utils/pricing';

export interface StripeSessionResponse {
  url: string;
}

export interface StripeCompleteResponse {
  status: 'completed' | 'already_completed' | 'pending' | 'bypass';
  subscriptions_created?: number;
}

export const createStripeSession = async (
  commandeId: number,
  items: CartItem[],
  customerEmail?: string
): Promise<string> => {
  const { data } = await client.post<StripeSessionResponse>('/stripe/create-session', {
    commande_id: commandeId,
    customer_email: customerEmail,
    // Fait pointer success_url / cancel_url sur le deep link `cyna://`
    // au lieu de FRONTEND_URL, injoignable depuis le téléphone.
    platform: 'mobile',
    items: items.map((item) => ({
      nom: item.produit.nom,
      label: `${item.produit.nom} – ${item.periodicite === 'annuel' ? 'Annuel' : 'Mensuel'}`,
      prix: getUnitPrice(item.produit, item.periodicite),
      quantity: item.quantite,
      isSubscription: item.produit.isSubscription ?? false,
      isAnnual: item.periodicite === 'annuel',
    })),
  });
  return data.url;
};

/** Idempotent : valide la commande et crée les abonnements si la session est payée. */
export const completeStripeSession = async (sessionId: string): Promise<StripeCompleteResponse> => {
  const { data } = await client.get<StripeCompleteResponse>(`/stripe/complete/${sessionId}`);
  return data;
};
