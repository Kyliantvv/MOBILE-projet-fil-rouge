import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { getMesCommandes } from '@/api/account';
import { CommandeCompte } from '@/types/account';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';
import { extractApiError } from '@/utils/apiError';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  payee:      { label: 'Payée',      color: Colors.success, bg: Colors.success + '22' },
  en_attente: { label: 'En attente', color: Colors.warning, bg: Colors.warning + '22' },
  annulee:    { label: 'Annulée',    color: Colors.error,   bg: Colors.error   + '22' },
};

const FALLBACK_STATUS = { label: 'Inconnu', color: Colors.textMuted, bg: Colors.textMuted + '22' };

function parseDate(isoString?: string | null): string {
  if (!isoString) return '—';
  // On retire l'offset de fuseau : le moteur JS d'iOS le parse mal.
  const clean = isoString.replace(/([+-]\d{2}:\d{2}|Z)$/, '');
  const d = new Date(clean);
  if (isNaN(d.getTime())) return isoString;
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export default function CommandesScreen() {
  const router = useRouter();
  const [commandes, setCommandes] = useState<CommandeCompte[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMesCommandes()
      .then(setCommandes)
      .catch((err) => setError(extractApiError(err, 'Impossible de charger les commandes')))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <SafeView>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mes commandes</Text>
        {!isLoading && !error && (
          <Text style={styles.subtitle}>
            {commandes.length} commande{commandes.length !== 1 ? 's' : ''}
          </Text>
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
          data={commandes}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const status = STATUS_CONFIG[(item.status ?? '').toLowerCase()] ?? FALLBACK_STATUS;
            return (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.commandeId}>Commande #{item.id}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
                      <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.date}>{parseDate(item.date)}</Text>
                </View>

                <View style={styles.cardBody}>
                  {item.lines.map((ligne) => (
                    <View key={ligne.id} style={styles.ligneRow}>
                      <Text style={styles.ligneNom} numberOfLines={1}>
                        {ligne.quantity} × {ligne.serviceName}
                      </Text>
                      <Text style={styles.ligneDuree}>{ligne.duration}</Text>
                    </View>
                  ))}

                  {item.payment.last4 ? (
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Paiement</Text>
                      <Text style={styles.infoValue}>
                        {item.payment.type ?? 'Carte'} •••• {item.payment.last4}
                      </Text>
                    </View>
                  ) : null}

                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>{formatPrice(parseFloat(item.amount) || 0)}</Text>
                  </View>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyTitle}>Aucune commande</Text>
              <Text style={styles.emptySubtitle}>Vos commandes apparaîtront ici</Text>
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
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 60 },
  loadingText: { color: Colors.textMuted, fontSize: 14 },
  errorIcon: { fontSize: 40 },
  errorText: { color: Colors.error, fontSize: 15, fontWeight: '600', textAlign: 'center' },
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
    gap: 4,
  },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  commandeId: { color: Colors.text, fontWeight: '700', fontSize: 15, flex: 1, marginRight: 8 },
  date: { color: Colors.textMuted, fontSize: 13 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: '700' },
  cardBody: { padding: 16, gap: 10 },
  ligneRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  ligneNom: { color: Colors.text, fontSize: 13, flex: 1 },
  ligneDuree: { color: Colors.textMuted, fontSize: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoLabel: { color: Colors.textMuted, fontSize: 13 },
  infoValue: { color: Colors.text, fontSize: 13, fontWeight: '600' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
  },
  totalLabel: { color: Colors.text, fontSize: 14, fontWeight: '700' },
  totalValue: { color: Colors.primary, fontSize: 16, fontWeight: '800' },
  emptyIcon: { fontSize: 48, marginBottom: 4 },
  emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '700' },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14 },
});
