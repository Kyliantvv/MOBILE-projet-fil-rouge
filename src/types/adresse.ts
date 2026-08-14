export interface Adresse {
  id: number;
  prenom: string;
  nom: string;
  ligne1: string;
  ligne2: string | null;
  ville: string;
  region: string;
  code_postal: string;
  pays: string;
  telephone: string | null;
}

export interface AdressePayload {
  prenom?: string;
  nom?: string;
  ligne1: string;
  ligne2?: string;
  ville: string;
  region?: string;
  code_postal: string;
  pays: string;
  telephone?: string;
}
