export interface Utilisateur {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  telephone?: string;
  roles: string[];
  isVerified: boolean;
}

export interface AuthResponse {
  token: string;
  user: Utilisateur;
}

export interface RegisterPayload {
  email: string;
  password: string;
  nom: string;
  prenom: string;
  telephone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
