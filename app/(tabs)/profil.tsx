import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';

export default function ProfilScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  if (!isAuthenticated) {
    return (
      <SafeView style={styles.centered}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>👤</Text>
        </View>
        <Text style={styles.guestTitle}>Mon compte</Text>
        <Text style={styles.guestSubtitle}>Connectez-vous pour accéder à votre espace personnel</Text>
        <View style={styles.guestButtons}>
          <Button label="Se connecter" onPress={() => router.push('/(auth)/login')} />
          <Button label="Créer un compte" onPress={() => router.push('/(auth)/register')} variant="outline" />
        </View>
      </SafeView>
    );
  }

  const initiales = (user?.nom ?? '?').slice(0, 2).toUpperCase();

  const MENU_ITEMS = [
    { label: 'Mes abonnements', icon: '🔄', onPress: () => router.push('/abonnements') },
    { label: 'Mes commandes', icon: '📦', onPress: () => router.push('/commandes') },
    { label: 'Mes adresses', icon: '📍', onPress: () => router.push('/adresses') },
    { label: 'Modifier mon profil', icon: '✏️', onPress: () => router.push('/edit-profil') },
    { label: 'Changer mon mot de passe', icon: '🔐', onPress: () => router.push('/change-password') },
  ];

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User card */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initiales}</Text>
            </View>
          </View>
          <Text style={styles.name}>{user?.nom}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          {user?.roles?.includes('ROLE_ADMIN') && (
            <View style={styles.adminBadge}>
              <Text style={styles.adminBadgeText}>Administrateur</Text>
            </View>
          )}
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
          {user?.numero && (
            <View style={[styles.infoRow, styles.infoRowBorder]}>
              <Text style={styles.infoLabel}>Téléphone</Text>
              <Text style={styles.infoValue}>{user.numero}</Text>
            </View>
          )}
          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Compte vérifié</Text>
            <Text style={[styles.infoValue, { color: user?.isVerified ? Colors.success : Colors.warning }]}>
              {user?.isVerified ? '✓ Oui' : '✗ Non'}
            </Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuItem, index < MENU_ITEMS.length - 1 && styles.menuItemBorder]}
              onPress={item.onPress}
            >
              <View style={styles.menuIconBox}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button
          label="Se déconnecter"
          onPress={logout}
          variant="outline"
          style={styles.logoutBtn}
        />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  icon: { fontSize: 40 },
  guestTitle: { color: Colors.text, fontSize: 24, fontWeight: '800', marginBottom: 8 },
  guestSubtitle: { color: Colors.textMuted, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 28 },
  guestButtons: { width: '100%', gap: 10 },
  content: { padding: 16, paddingBottom: 40, gap: 16 },
  userCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  avatarWrapper: { marginBottom: 8 },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: Colors.white, fontSize: 28, fontWeight: '800' },
  name: { color: Colors.text, fontSize: 20, fontWeight: '800' },
  email: { color: Colors.textMuted, fontSize: 14 },
  adminBadge: {
    backgroundColor: Colors.primary + '22',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 4,
  },
  adminBadgeText: { color: Colors.primary, fontSize: 12, fontWeight: '700' },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14 },
  infoRowBorder: { borderTopWidth: 1, borderTopColor: Colors.border },
  infoLabel: { color: Colors.textMuted, fontSize: 14 },
  infoValue: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: { fontSize: 18 },
  menuLabel: { flex: 1, color: Colors.text, fontSize: 15 },
  menuArrow: { color: Colors.textMuted, fontSize: 22 },
  logoutBtn: { borderColor: Colors.error },
});
