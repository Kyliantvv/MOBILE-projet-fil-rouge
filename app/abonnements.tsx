import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getAbonnements } from '@/api/abonnements';
import { Abonnement } from '@/types/abonnement';
import { Colors } from '@/constants/colors';
import { formatDate, formatPrice } from '@/utils/format';

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'error'> = {
  actif: 'success',
  suspendu: 'warning',
  resilie: 'error',
};

export default function AbonnementsScreen() {
  const router = useRouter();
  const [abonnements, setAbonnements] = useState<Abonnement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAbonnements().then(setAbonnements).finally(() => setIsLoading(false));
  }, []);

  return (
    <SafeView>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mes abonnements</Text>
      </View>
      {isLoading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={abonnements}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.nom}>{item.produit.nom}</Text>
                <Badge label={item.statut} variant={STATUS_VARIANT[item.statut] ?? 'default'} />
              </View>
              <Text style={styles.info}>Depuis le {formatDate(item.dateDebut)}</Text>
              {item.dateFin && <Text style={styles.info}>Jusqu'au {formatDate(item.dateFin)}</Text>}
              <Text style={styles.prix}>{formatPrice(item.prixPaye)} / {item.periodicite}</Text>
            </Card>
          )}
          ListEmptyComponent={<Text style={styles.empty}>Aucun abonnement actif</Text>}
        />
      )}
    </SafeView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, gap: 12 },
  back: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  list: { paddingHorizontal: 16, paddingBottom: 40, gap: 12 },
  card: {},
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  nom: { color: Colors.text, fontWeight: '700', fontSize: 16 },
  info: { color: Colors.textMuted, fontSize: 13, marginBottom: 2 },
  prix: { color: Colors.primary, fontWeight: '700', fontSize: 15, marginTop: 8 },
  empty: { color: Colors.textMuted, textAlign: 'center', marginTop: 60, fontSize: 15 },
});
