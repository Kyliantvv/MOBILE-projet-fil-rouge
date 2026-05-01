import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { getProduit } from '@/api/produits';
import { Produit } from '@/types/produit';
import { useCart } from '@/contexts/CartContext';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';

export default function ProduitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCart();
  const [produit, setProduit] = useState<Produit | null>(null);
  const [periodicite, setPeriodicite] = useState<'mensuel' | 'annuel'>('mensuel');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProduit(Number(id))
      .then(setProduit)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return (
      <SafeView style={{ alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </SafeView>
    );
  }

  if (!produit) {
    return (
      <SafeView style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: Colors.error }}>Service introuvable</Text>
      </SafeView>
    );
  }

  const prix = periodicite === 'mensuel' ? produit.prixMensuel : produit.prixAnnuel;

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>

        <Text style={styles.categorie}>{produit.categorie?.nom ?? 'Service'}</Text>
        <Text style={styles.nom}>{produit.nom}</Text>
        <Text style={styles.description}>{produit.description}</Text>

        <View style={styles.toggle}>
          {(['mensuel', 'annuel'] as const).map((p) => (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriodicite(p)}
              style={[styles.toggleBtn, periodicite === p && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, periodicite === p && styles.toggleTextActive]}>
                {p === 'mensuel' ? 'Mensuel' : 'Annuel −10%'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.pricingBox}>
          <Text style={styles.prix}>{formatPrice(prix)}</Text>
          <Text style={styles.prixUnit}>/ {periodicite === 'mensuel' ? 'mois' : 'an'}</Text>
        </View>

        <Button
          label="Ajouter au panier"
          onPress={() => {
            addItem(produit, periodicite);
            router.push('/(tabs)/panier');
          }}
        />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingBottom: 40 },
  back: { marginBottom: 24 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  categorie: { color: Colors.primary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  nom: { color: Colors.text, fontSize: 28, fontWeight: '800', marginBottom: 12 },
  description: { color: Colors.textMuted, fontSize: 15, lineHeight: 24, marginBottom: 28 },
  toggle: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 10, padding: 4, marginBottom: 20 },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  toggleBtnActive: { backgroundColor: Colors.primary },
  toggleText: { color: Colors.textMuted, fontWeight: '600', fontSize: 14 },
  toggleTextActive: { color: Colors.white },
  pricingBox: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, marginBottom: 24 },
  prix: { color: Colors.text, fontSize: 40, fontWeight: '800' },
  prixUnit: { color: Colors.textMuted, fontSize: 16, marginBottom: 6 },
});
