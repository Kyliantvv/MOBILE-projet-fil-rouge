import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeView } from '@/components/layout/SafeView';
import { ProduitCard } from '@/components/produits/ProduitCard';
import { CategoryFilter } from '@/components/categories/CategoryFilter';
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
    p.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeView>
      <View style={styles.header}>
        <Text style={styles.title}>Catalogue</Text>
        <TextInput
          style={styles.search}
          placeholder="Rechercher un service..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      {isLoading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <ProduitCard produit={item} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Aucun service trouvé</Text>}
        />
      )}
    </SafeView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 12 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800', marginBottom: 12 },
  search: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 11,
    color: Colors.text,
    fontSize: 15,
  },
  list: { paddingHorizontal: 16, paddingBottom: 40 },
  empty: { color: Colors.textMuted, textAlign: 'center', marginTop: 40 },
});
