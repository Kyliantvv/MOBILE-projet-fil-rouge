import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';

export default function ProfilScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  if (!isAuthenticated) {
    return (
      <SafeView style={styles.centered}>
        <Text style={styles.icon}>👤</Text>
        <Text style={styles.title}>Mon compte</Text>
        <Text style={styles.subtitle}>Connectez-vous pour accéder à votre espace</Text>
        <Button label="Se connecter" onPress={() => router.push('/(auth)/login')} style={{ marginTop: 24, width: '80%' }} />
        <Button label="Créer un compte" onPress={() => router.push('/(auth)/register')} variant="outline" style={{ marginTop: 12, width: '80%' }} />
      </SafeView>
    );
  }

  const MENU_ITEMS = [
    { label: 'Mes commandes', icon: '📦', onPress: () => {} },
    { label: 'Mes abonnements', icon: '🔄', onPress: () => router.push('/abonnements') },
    { label: 'Moyens de paiement', icon: '💳', onPress: () => {} },
    { label: 'Modifier mon profil', icon: '✏️', onPress: () => {} },
    { label: 'Changer mon mot de passe', icon: '🔐', onPress: () => {} },
  ];

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.prenom?.[0]}{user?.nom?.[0]}
            </Text>
          </View>
          <Text style={styles.name}>{user?.prenom} {user?.nom}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </Card>

        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity key={item.label} style={styles.menuItem} onPress={item.onPress}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button label="Se déconnecter" onPress={logout} variant="outline" style={styles.logoutBtn} />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 56, marginBottom: 16 },
  title: { color: Colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: Colors.textMuted, fontSize: 14, marginTop: 6, textAlign: 'center' },
  content: { padding: 20, gap: 20, paddingBottom: 40 },
  userCard: { alignItems: 'center', gap: 8 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  avatarText: { color: Colors.white, fontSize: 26, fontWeight: '700' },
  name: { color: Colors.text, fontSize: 20, fontWeight: '700' },
  email: { color: Colors.textMuted, fontSize: 14 },
  menu: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 14,
  },
  menuIcon: { fontSize: 20 },
  menuLabel: { flex: 1, color: Colors.text, fontSize: 15 },
  menuArrow: { color: Colors.textMuted, fontSize: 20 },
  logoutBtn: { borderColor: Colors.error },
});
