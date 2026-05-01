import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';

export default function CheckoutSuccessScreen() {
  const router = useRouter();

  return (
    <SafeView style={styles.centered}>
      <Text style={styles.icon}>✅</Text>
      <Text style={styles.title}>Commande confirmée</Text>
      <Text style={styles.subtitle}>
        Merci pour votre confiance. Votre commande a bien été enregistrée. Vous recevrez un email de confirmation.
      </Text>
      <View style={styles.actions}>
        <Button label="Mes abonnements" onPress={() => router.push('/abonnements')} />
        <Button label="Retour à l'accueil" onPress={() => router.replace('/(tabs)')} variant="outline" />
      </View>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  icon: { fontSize: 72, marginBottom: 20 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  subtitle: { color: Colors.textMuted, fontSize: 15, textAlign: 'center', lineHeight: 24, marginBottom: 36 },
  actions: { width: '100%', gap: 12 },
});
