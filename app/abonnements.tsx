import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { getAbonnements } from '@/api/abonnements';
import { Abonnement } from '@/types/abonnement';
import { Colors } from '@/constants/colors';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  actif:      { label: 'Actif',      color: Colors.success,   bg: Colors.success   + '22' },
  en_attente: { label: 'En attente', color: Colors.warning,   bg: Colors.warning   + '22' },
  annule:     { label: 'Annulé',     color: Colors.error,     bg: Colors.error     + '22' },
  expire:     { label: 'Expiré',     color: Colors.textMuted, bg: Colors.textMuted + '22' },
};

const FALLBACK_STATUS = { label: 'Inconnu', color: Colors.textMuted, bg: Colors.textMuted + '22' };

function parseDate(isoString?: string | null): string {
  if (!isoString) return '—';
  try {
    // Remove timezone offset to avoid iOS JSC parsing issues
    const clean = isoString.replace(/([+-]\d{2}:\d{2}|Z)$/, '');
    const d = new Date(clean);
    if (isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch {
    return isoString;
  }
}

function getProduitLabel(produit: Abonnement['produit']): string {
  if (!produit) return 'Service inconnu';
  if (typeof produit === 'string') return `Service #${produit.split('/').pop() ?? '?'}`;
  return produit.nom ?? `Service #${produit.id ?? '?'}`;
}

export default function AbonnementsScreen() {
  const router = useRouter();
  const [abonnements, setAbonnements] = useState<Abonnement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAbonnements()
      .then(setAbonnements)
      .catch(() => setError('Impossible de charger les abonnements'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <SafeView>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mes abonnements</Text>
        {!isLoading && !error && (
          <Text style={styles.subtitle}>{abonnements.length} abonnement{abonnements.length !== 1 ? 's' : ''}</Text>
        )}
      </View>

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={Colors.primary} size="large" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={abonnements}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const status = STATUS_CONFIG[(item.statut ?? '').toLowerCase()] ?? FALLBACK_STATUS;
            return (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.produitId} numberOfLines={1}>{getProduitLabel(item.produit)}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
                      <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Début</Text>
                    <Text style={styles.infoValue}>{parseDate(item.date_debut)}</Text>
                  </View>
                  {item.date_fin && (
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Fin</Text>
                      <Text style={styles.infoValue}>{parseDate(item.date_fin)}</Text>
                    </View>
                  )}
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Souscrit le</Text>
                    <Text style={styles.infoValue}>{parseDate(item.createdAt)}</Text>
                  </View>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Text style={styles.emptyIcon}>📋</Text>
              <Text style={styles.emptyTitle}>Aucun abonnement</Text>
              <Text style={styles.emptySubtitle}>Vos abonnements apparaîtront ici</Text>
            </View>
          }
        />
      )}
    </SafeView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 12 },
  backBtn: { marginBottom: 16 },
  back: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800', marginBottom: 4 },
  subtitle: { color: Colors.textMuted, fontSize: 13 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  loadingText: { color: Colors.textMuted, fontSize: 14 },
  errorIcon: { fontSize: 40 },
  errorText: { color: Colors.error, fontSize: 15, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingBottom: 40, gap: 12 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  cardHeader: {
    padding: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  produitId: { color: Colors.text, fontWeight: '700', fontSize: 15, flex: 1, marginRight: 8 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: '700' },
  cardBody: { padding: 16, gap: 10 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLabel: { color: Colors.textMuted, fontSize: 13 },
  infoValue: { color: Colors.text, fontSize: 13, fontWeight: '600' },
  emptyIcon: { fontSize: 48, marginBottom: 4 },
  emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '700' },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14 },
});
