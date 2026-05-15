import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Produit } from '@/types/produit';

interface ProduitCardProps {
  produit: Produit;
}

export const ProduitCard = ({ produit }: ProduitCardProps) => {
  const router = useRouter();
  const prix = parseFloat(produit.prix);

  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/produit/${produit.id}`)}>
      {produit.produit_img ? (
        <Image source={{ uri: produit.produit_img }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderIcon}>🛡️</Text>
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{produit.categorie?.nom ?? 'Service'}</Text>
          </View>
          {produit.isSubscription && (
            <View style={styles.subscriptionBadge}>
              <Text style={styles.subscriptionText}>Abonnement</Text>
            </View>
          )}
        </View>
        <Text style={styles.nom}>{produit.nom}</Text>
        <Text style={styles.description} numberOfLines={2}>{produit.description}</Text>
        <View style={styles.footer}>
          <View>
            <Text style={styles.prix}>{prix.toFixed(0)}€<Text style={styles.prixUnit}>/mois</Text></Text>
            {produit.prixAnnuel && (
              <Text style={styles.prixAnnuel}>{parseFloat(produit.prixAnnuel).toFixed(0)}€/an</Text>
            )}
          </View>
          <View style={styles.discoverBtn}>
            <Text style={styles.discoverText}>Voir →</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 140 },
  imagePlaceholder: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: { fontSize: 32 },
  body: { padding: 14, gap: 6 },
  topRow: { flexDirection: 'row', gap: 6 },
  categoryBadge: {
    backgroundColor: Colors.primary + '22',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: { color: Colors.primary, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  subscriptionBadge: {
    backgroundColor: Colors.success + '22',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  subscriptionText: { color: Colors.success, fontSize: 10, fontWeight: '700' },
  nom: { color: Colors.text, fontSize: 16, fontWeight: '800' },
  description: { color: Colors.textMuted, fontSize: 13, lineHeight: 18 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4 },
  prix: { color: Colors.text, fontSize: 20, fontWeight: '800' },
  prixUnit: { color: Colors.textMuted, fontSize: 12, fontWeight: '400' },
  prixAnnuel: { color: Colors.textMuted, fontSize: 11, marginTop: 1 },
  discoverBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  discoverText: { color: Colors.white, fontWeight: '700', fontSize: 13 },
});
