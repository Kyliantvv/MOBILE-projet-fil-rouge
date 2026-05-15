import client from './client';
import { AuthResponse, LoginPayload, RegisterPayload, Utilisateur } from '@/types/user';

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await client.post<AuthResponse>('/mobile/login_check', payload);
  return data;
};

export const register = async (payload: RegisterPayload): Promise<void> => {
  await client.post('/register', payload);
};

export const getMe = async (): Promise<Utilisateur> => {
  const { data } = await client.get<Utilisateur>('/me');
  return data;
};

export const updateMe = async (payload: Partial<Utilisateur>): Promise<Utilisateur> => {
  const { data } = await client.patch<Utilisateur>('/me', payload);
  return data;
};

export const changePassword = async (payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> => {
  await client.post('/me/password', payload);
};

export const forgotPassword = async (email: string): Promise<void> => {
  await client.post('/forgot-password', { email });
};

export const resetPassword = async (token: string, password: string): Promise<void> => {
  await client.post(`/reset-password/${token}`, { password });
};
