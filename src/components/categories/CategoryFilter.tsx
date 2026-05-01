import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Categorie } from '@/types/categorie';
import { Colors } from '@/constants/colors';

interface CategoryFilterProps {
  categories: Categorie[];
  selected: number | null;
  onSelect: (id: number | null) => void;
}

export const CategoryFilter = ({ categories, selected, onSelect }: CategoryFilterProps) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.content}>
    <TouchableOpacity
      onPress={() => onSelect(null)}
      style={[styles.chip, !selected && styles.chipActive]}
    >
      <Text style={[styles.chipText, !selected && styles.chipTextActive]}>Tous</Text>
    </TouchableOpacity>
    {categories.map((cat) => (
      <TouchableOpacity
        key={cat.id}
        onPress={() => onSelect(cat.id)}
        style={[styles.chip, selected === cat.id && styles.chipActive]}
      >
        <Text style={[styles.chipText, selected === cat.id && styles.chipTextActive]}>
          {cat.nom}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: { marginBottom: 16 },
  content: { paddingHorizontal: 16, gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { color: Colors.textMuted, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: Colors.white },
});
