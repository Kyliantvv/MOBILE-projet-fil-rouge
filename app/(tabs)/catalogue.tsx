import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeView } from '@/components/layout/SafeView';
import { ProduitCard } from '@/components/produits/ProduitCard';
import { getProduits } from '@/api/produits';
import { getCategories } from '@/api/categories';
import { Produit } from '@/types/produit';
import { Categorie } from '@/types/categorie';
import { Colors } from '@/constants/colors';

export default function CatalogueScreen() {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [categories, setCategories] = useState<Categorie[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProduits(), getCategories()])
      .then(([p, c]) => { setProduits(p); setCategories(c); })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    setIsLoading(true);
    getProduits(selectedCategory ?? undefined)
      .then(setProduits)
      .finally(() => setIsLoading(false));
  }, [selectedCategory]);

  const filtered = produits.filter((p) =>
    p.nom.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeView>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Catalogue</Text>
        <Text style={styles.subtitle}>{produits.length} services disponibles</Text>
        <View style={styles.searchWrapper}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.search}
            placeholder="Rechercher un service..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category filters */}
      <View style={styles.filterScroll}>
        <FlatList
          data={[{ id: null as unknown as number, nom: 'Tous' }, ...categories]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => {
            const active = item.id === null ? selectedCategory === null : selectedCategory === item.id;
            return (
              <TouchableOpacity
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setSelectedCategory(item.id === null ? null : item.id)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {item.nom}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Products */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={Colors.primary} size="large" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ProduitCard produit={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔎</Text>
              <Text style={styles.emptyTitle}>Aucun service trouvé</Text>
              <Text style={styles.emptySubtitle}>Essayez avec d'autres mots-clés</Text>
            </View>
          }
        />
      )}
    </SafeView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 12 },
  title: { color: Colors.text, fontSize: 28, fontWeight: '800', marginBottom: 2 },
  subtitle: { color: Colors.textMuted, fontSize: 13, marginBottom: 14 },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    gap: 8,
  },
  searchIcon: { fontSize: 16 },
  search: {
    flex: 1,
    paddingVertical: 12,
    color: Colors.text,
    fontSize: 15,
  },
  clearSearch: { color: Colors.textMuted, fontSize: 16, padding: 4 },
  filterScroll: { marginBottom: 4 },
  filterList: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: { color: Colors.textMuted, fontWeight: '600', fontSize: 13 },
  filterTextActive: { color: Colors.white },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: Colors.textMuted, fontSize: 14 },
  list: { paddingHorizontal: 16, paddingBottom: 40, paddingTop: 8 },
  emptyContainer: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '700' },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14 },
});
