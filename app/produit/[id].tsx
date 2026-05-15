import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { getProduit } from '@/api/produits';
import { Produit } from '@/types/produit';
import { useCart } from '@/contexts/CartContext';
import { Colors } from '@/constants/colors';

export default function ProduitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCart();
  const [produit, setProduit] = useState<Produit | null>(null);
  const [periodicite, setPeriodicite] = useState<'mensuel' | 'annuel'>('mensuel');
  const [isLoading, setIsLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getProduit(Number(id))
      .then(setProduit)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return (
      <SafeView style={styles.centered}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </SafeView>
    );
  }

  if (!produit) {
    return (
      <SafeView style={styles.centered}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>Service introuvable</Text>
        <Button label="Retour" onPress={() => router.back()} style={{ marginTop: 16 }} />
      </SafeView>
    );
  }

  const prixMensuel = parseFloat(produit.prix);
  const prixAnnuel = produit.prixAnnuel ? parseFloat(produit.prixAnnuel) : prixMensuel * 12;
  const prix = periodicite === 'mensuel' ? prixMensuel : prixAnnuel;
  const economie = prixAnnuel < prixMensuel * 12
    ? Math.round(((prixMensuel * 12 - prixAnnuel) / (prixMensuel * 12)) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(produit, periodicite);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>

        {produit.produit_img ? (
          <Image source={{ uri: produit.produit_img }} style={styles.heroImg} resizeMode="cover" />
        ) : null}

        <View style={styles.header}>
          <View style={styles.tagsRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{produit.categorie?.nom ?? 'Service'}</Text>
            </View>
            {produit.isSubscription && (
              <View style={styles.subBadge}>
                <Text style={styles.subText}>Abonnement</Text>
              </View>
            )}
          </View>
          <Text style={styles.nom}>{produit.nom}</Text>
          <Text style={styles.description}>{produit.description}</Text>
        </View>

        {/* Periodicite toggle */}
        {produit.isSubscription && (
          <View style={styles.toggleContainer}>
            <View style={styles.toggle}>
              {(['mensuel', 'annuel'] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPeriodicite(p)}
                  style={[styles.toggleBtn, periodicite === p && styles.toggleBtnActive]}
                >
                  <Text style={[styles.toggleText, periodicite === p && styles.toggleTextActive]}>
                    {p === 'mensuel' ? 'Mensuel' : economie > 0 ? `Annuel  −${economie}%` : 'Annuel'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Pricing */}
        <View style={styles.pricingBox}>
          <Text style={styles.prixLabel}>
            {periodicite === 'mensuel' ? 'Prix mensuel' : 'Prix annuel'}
          </Text>
          <View style={styles.prixRow}>
            <Text style={styles.prix}>{prix.toFixed(2).replace('.', ',')}€</Text>
            <Text style={styles.prixUnit}>/ {periodicite === 'mensuel' ? 'mois' : 'an'}</Text>
          </View>
          {periodicite === 'mensuel' && produit.prixAnnuel && economie > 0 && (
            <Text style={styles.economieHint}>Économisez {economie}% avec l'abonnement annuel</Text>
          )}
        </View>

        {/* Description détaillée */}
        {produit.descriptionDetaillee && (
          <View style={styles.detailsBox}>
            <Text style={styles.detailsTitle}>Ce qui est inclus</Text>
            {produit.descriptionDetaillee.split('\n').filter(Boolean).map((line, i) => (
              <View key={i} style={styles.detailLine}>
                <Text style={styles.detailBullet}>✓</Text>
                <Text style={styles.detailText}>{line.replace(/^[-•]\s*/, '')}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.actions}>
          <Button
            label={added ? '✓ Ajouté au panier' : 'Ajouter au panier'}
            onPress={handleAddToCart}
          />
          <Button
            label="Voir le panier"
            onPress={() => router.push('/(tabs)/panier')}
            variant="outline"
          />
        </View>
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center' },
  errorIcon: { fontSize: 48, marginBottom: 12 },
  errorText: { color: Colors.error, fontSize: 16, fontWeight: '600' },
  content: { paddingBottom: 40 },
  back: { padding: 20, paddingBottom: 12 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  heroImg: { width: '100%', height: 200 },
  header: { padding: 20, gap: 10 },
  tagsRow: { flexDirection: 'row', gap: 8 },
  categoryBadge: {
    backgroundColor: Colors.primary + '22',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: { color: Colors.primary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  subBadge: {
    backgroundColor: Colors.success + '22',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  subText: { color: Colors.success, fontSize: 11, fontWeight: '700' },
  nom: { color: Colors.text, fontSize: 26, fontWeight: '800', lineHeight: 32 },
  description: { color: Colors.textMuted, fontSize: 15, lineHeight: 24 },
  toggleContainer: { paddingHorizontal: 20 },
  toggle: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 9 },
  toggleBtnActive: { backgroundColor: Colors.primary },
  toggleText: { color: Colors.textMuted, fontWeight: '600', fontSize: 14 },
  toggleTextActive: { color: Colors.white },
  pricingBox: {
    margin: 20,
    padding: 20,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  prixLabel: { color: Colors.textMuted, fontSize: 13 },
  prixRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  prix: { color: Colors.text, fontSize: 42, fontWeight: '800' },
  prixUnit: { color: Colors.textMuted, fontSize: 16, marginBottom: 6 },
  economieHint: { color: Colors.success, fontSize: 13, fontWeight: '600', marginTop: 4 },
  detailsBox: {
    marginHorizontal: 20,
    marginBottom: 8,
    padding: 16,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  detailsTitle: { color: Colors.text, fontWeight: '700', fontSize: 15, marginBottom: 4 },
  detailLine: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  detailBullet: { color: Colors.primary, fontWeight: '700', fontSize: 14, marginTop: 1 },
  detailText: { color: Colors.textMuted, fontSize: 14, lineHeight: 20, flex: 1 },
  actions: { padding: 20, gap: 10 },
});
