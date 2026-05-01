import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Produit } from '@/types/produit';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';
import { useCart } from '@/contexts/CartContext';

interface ProduitCardProps {
  produit: Produit;
}

export const ProduitCard = ({ produit }: ProduitCardProps) => {
  const router = useRouter();
  const { addItem } = useCart();

  return (
    <TouchableOpacity onPress={() => router.push(`/produit/${produit.id}`)}>
      <Card style={styles.card}>
        <Text style={styles.nom}>{produit.nom}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {produit.description}
        </Text>
        <View style={styles.pricing}>
          <Text style={styles.prix}>{formatPrice(produit.prixMensuel)}<Text style={styles.unit}>/mois</Text></Text>
        </View>
        <Button
          label="Ajouter au panier"
          onPress={() => addItem(produit, 'mensuel')}
          style={styles.btn}
        />
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  nom: { color: Colors.text, fontSize: 17, fontWeight: '700', marginBottom: 6 },
  description: { color: Colors.textMuted, fontSize: 14, marginBottom: 12, lineHeight: 20 },
  pricing: { marginBottom: 14 },
  prix: { color: Colors.primary, fontSize: 20, fontWeight: '700' },
  unit: { color: Colors.textMuted, fontSize: 14, fontWeight: '400' },
  btn: { paddingVertical: 10 },
});
