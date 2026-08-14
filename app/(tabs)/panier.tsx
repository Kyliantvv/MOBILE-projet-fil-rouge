import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';
import { getLineTotal } from '@/utils/pricing';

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
        <Text style={styles.emptySubtitle}>Ajoutez des services depuis le catalogue pour commencer</Text>
        <Button label="Voir le catalogue" onPress={() => router.push('/(tabs)/catalogue')} style={styles.catalogueBtn} />
      </SafeView>
    );
  }

  return (
    <SafeView>
      <View style={styles.header}>
        <Text style={styles.title}>Mon panier</Text>
        <TouchableOpacity onPress={clearCart} style={styles.clearBtn}>
          <Text style={styles.clearBtnText}>Vider</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => `${item.produit.id}-${item.periodicite}`}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.itemHeader}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemNom}>{item.produit.nom}</Text>
                <View style={styles.periodeBadge}>
                  <Text style={styles.periodeText}>{item.periodicite === 'mensuel' ? 'Mensuel' : 'Annuel'}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => removeItem(item.produit.id)} style={styles.removeBtn}>
                <Text style={styles.removeBtnText}>🗑️</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.itemFooter}>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantite(item.produit.id, item.quantite - 1)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty}>{item.quantite}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantite(item.produit.id, item.quantite + 1)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.itemPrix}>
                {getLineTotal(item).toFixed(2).replace('.', ',')}€
                <Text style={styles.itemPrixUnit}>{item.periodicite === 'mensuel' ? '/mois' : '/an'}</Text>
              </Text>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{items.length} service{items.length > 1 ? 's' : ''}</Text>
              <Text style={styles.summaryValue}>{total.toFixed(2).replace('.', ',')}€</Text>
            </View>
          </View>
        }
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total à payer</Text>
          <Text style={styles.totalValue}>{total.toFixed(2).replace('.', ',')}€</Text>
        </View>
        <Button label="Passer commande" onPress={handleCheckout} />
        {!isAuthenticated && (
          <Text style={styles.loginHint}>Vous devrez vous connecter pour finaliser</Text>
        )}
      </View>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { color: Colors.text, fontSize: 22, fontWeight: '800', marginBottom: 8 },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 28 },
  catalogueBtn: { width: '100%' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 12,
  },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  clearBtn: { paddingVertical: 6, paddingHorizontal: 10 },
  clearBtnText: { color: Colors.error, fontWeight: '600', fontSize: 14 },
  list: { paddingHorizontal: 16, paddingBottom: 16 },
  itemCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 10,
    gap: 12,
  },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemInfo: { flex: 1, gap: 6 },
  itemNom: { color: Colors.text, fontWeight: '700', fontSize: 15 },
  periodeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary + '22',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  periodeText: { color: Colors.primary, fontSize: 11, fontWeight: '700' },
  removeBtn: { padding: 4 },
  removeBtnText: { fontSize: 18 },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  qtyBtn: { paddingHorizontal: 14, paddingVertical: 8 },
  qtyBtnText: { color: Colors.primary, fontSize: 20, fontWeight: '700' },
  qty: { color: Colors.text, fontWeight: '700', fontSize: 16, minWidth: 28, textAlign: 'center' },
  itemPrix: { color: Colors.primary, fontWeight: '800', fontSize: 18 },
  itemPrixUnit: { color: Colors.textMuted, fontWeight: '500', fontSize: 12 },
  summaryBox: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginTop: 4,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { color: Colors.textMuted, fontSize: 14 },
  summaryValue: { color: Colors.text, fontWeight: '700', fontSize: 14 },
  footer: {
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 12,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: Colors.textMuted, fontSize: 15 },
  totalValue: { color: Colors.text, fontSize: 24, fontWeight: '800' },
  loginHint: { color: Colors.textMuted, fontSize: 12, textAlign: 'center' },
});
