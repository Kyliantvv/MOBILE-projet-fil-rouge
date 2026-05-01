import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';

export default function PanierScreen() {
  const { items, removeItem, updateQuantite, total, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/(auth)/login');
      return;
    }
    router.push('/checkout');
  };

  if (items.length === 0) {
    return (
      <SafeView style={styles.centered}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyTitle}>Panier vide</Text>
        <Text style={styles.emptySubtitle}>Ajoutez des services depuis le catalogue</Text>
        <Button label="Voir le catalogue" onPress={() => router.push('/(tabs)/catalogue')} style={{ marginTop: 24 }} />
      </SafeView>
    );
  }

  return (
    <SafeView>
      <View style={styles.header}>
        <Text style={styles.title}>Mon panier</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearBtn}>Vider</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => `${item.produit.id}-${item.periodicite}`}
        renderItem={({ item }) => (
          <Card style={styles.item}>
            <Text style={styles.itemNom}>{item.produit.nom}</Text>
            <Text style={styles.itemPeriode}>{item.periodicite}</Text>
            <View style={styles.itemActions}>
              <TouchableOpacity onPress={() => updateQuantite(item.produit.id, item.quantite - 1)}>
                <Text style={styles.qtyBtn}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{item.quantite}</Text>
              <TouchableOpacity onPress={() => updateQuantite(item.produit.id, item.quantite + 1)}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
              <Text style={styles.itemPrix}>
                {formatPrice(
                  (item.periodicite === 'mensuel' ? item.produit.prixMensuel : item.produit.prixAnnuel) * item.quantite
                )}
              </Text>
              <TouchableOpacity onPress={() => removeItem(item.produit.id)}>
                <Text style={styles.removeBtn}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
        contentContainerStyle={styles.list}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
        <Button label="Commander" onPress={handleCheckout} />
      </View>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { color: Colors.text, fontSize: 22, fontWeight: '700' },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14, marginTop: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  clearBtn: { color: Colors.error, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingBottom: 16 },
  item: { marginBottom: 12 },
  itemNom: { color: Colors.text, fontWeight: '700', fontSize: 16, marginBottom: 2 },
  itemPeriode: { color: Colors.textMuted, fontSize: 12, textTransform: 'capitalize', marginBottom: 10 },
  itemActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: { color: Colors.primary, fontSize: 22, fontWeight: '700', paddingHorizontal: 4 },
  qty: { color: Colors.text, fontWeight: '600', fontSize: 16, minWidth: 20, textAlign: 'center' },
  itemPrix: { color: Colors.primary, fontWeight: '700', fontSize: 15, marginLeft: 'auto' },
  removeBtn: { fontSize: 18 },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: Colors.border },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  totalLabel: { color: Colors.textMuted, fontSize: 16 },
  totalValue: { color: Colors.text, fontSize: 20, fontWeight: '800' },
});
