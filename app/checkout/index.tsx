import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useCart } from '@/contexts/CartContext';
import { createCommande } from '@/api/commandes';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';

export default function CheckoutScreen() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleOrder = async () => {
    setIsLoading(true);
    setError('');
    try {
      await createCommande({
        lignes: items.map((item) => ({
          produit: `/api/produits/${item.produit.id}`,
          quantite: item.quantite,
          periodicite: item.periodicite,
        })),
      });
      clearCart();
      router.replace('/checkout/success');
    } catch {
      setError('Une erreur est survenue lors de la commande.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Récapitulatif</Text>

        <Card style={styles.summary}>
          {items.map((item) => (
            <View key={`${item.produit.id}-${item.periodicite}`} style={styles.line}>
              <Text style={styles.lineNom}>{item.produit.nom}</Text>
              <Text style={styles.linePrix}>
                {formatPrice(
                  (item.periodicite === 'mensuel'
                    ? parseFloat(item.produit.prix)
                    : parseFloat(item.produit.prixAnnuel ?? item.produit.prix) / 12) * item.quantite
                )}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.line}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </Card>

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button label="Confirmer la commande" onPress={handleOrder} isLoading={isLoading} />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 20, paddingBottom: 40 },
  back: { marginBottom: 8 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 28, fontWeight: '800' },
  summary: { gap: 12 },
  line: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lineNom: { color: Colors.text, fontSize: 14, flex: 1 },
  linePrix: { color: Colors.textMuted, fontSize: 14 },
  divider: { height: 1, backgroundColor: Colors.border },
  totalLabel: { color: Colors.text, fontWeight: '700', fontSize: 16 },
  totalValue: { color: Colors.primary, fontWeight: '800', fontSize: 18 },
  error: { color: Colors.error, fontSize: 13, textAlign: 'center' },
});
