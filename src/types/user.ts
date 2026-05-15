export interface Utilisateur {
  id: number;
  email: string;
  nom: string;
  numero?: string;
  roles: string[];
  isVerified: boolean;
}

export interface AuthResponse {
  token: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  nom: string;
  numero?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
