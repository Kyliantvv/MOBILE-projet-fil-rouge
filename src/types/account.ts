import { Adresse } from './adresse';

export interface CommandeLigne {
  id: number;
  serviceId: number | null;
  serviceName: string;
  serviceType: string;
  quantity: number;
  duration: string;
  isAnnual: boolean;
  unitPrice: string | null;
}

/** Forme renvoyée par AccountController::serializeOrder (pas API Platform). */
export interface CommandeCompte {
  id: number;
  date: string | null;
  year: string | null;
  serviceName: string;
  serviceType: string;
  duration: string;
  amount: string;
  status: string;
  activity: 'active' | 'resiliee';
  lines: CommandeLigne[];
  payment: { type: string | null; last4: string | null };
  address: Adresse | null;
  invoiceUrl: string;
}

export interface PasswordPayload {
  ancienMotDePasse: string;
  nouveauMotDePasse: string;
  confirmation: string;
}
