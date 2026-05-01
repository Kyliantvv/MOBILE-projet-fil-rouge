import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { forgotPassword } from '@/api/auth';
import { Colors } from '@/constants/colors';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return;
    setIsLoading(true);
    try {
      await forgotPassword(email);
      Alert.alert('Email envoyé', 'Consultez votre boite mail pour réinitialiser votre mot de passe.', [
        { text: 'OK', onPress: () => router.push('/(auth)/login') },
      ]);
    } catch {
      Alert.alert('Erreur', 'Une erreur est survenue, veuillez réessayer.');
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
        <Text style={styles.title}>Mot de passe oublié</Text>
        <Text style={styles.subtitle}>Entrez votre email pour recevoir un lien de réinitialisation</Text>
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="vous@exemple.com" />
        <Button label="Envoyer le lien" onPress={handleSubmit} isLoading={isLoading} />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingTop: 16 },
  back: { marginBottom: 32 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 28, fontWeight: '800', marginBottom: 8 },
  subtitle: { color: Colors.textMuted, fontSize: 14, marginBottom: 28, lineHeight: 22 },
});
