import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';

export default function RegisterScreen() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ prenom: '', nom: '', email: '', password: '', telephone: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const set = (field: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleRegister = async () => {
    if (!form.prenom || !form.nom || !form.email || !form.password) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await register(form);
      Alert.alert('Compte créé', 'Un email de vérification a été envoyé à votre adresse.', [
        { text: 'OK', onPress: () => router.push('/(auth)/login') },
      ]);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Créer un compte</Text>
        <Text style={styles.subtitle}>Rejoignez Cyna pour protéger votre entreprise</Text>

        <View style={styles.form}>
          <View style={styles.row}>
            <Input label="Prénom *" value={form.prenom} onChangeText={set('prenom')} placeholder="Jean" style={styles.halfInput} />
            <Input label="Nom *" value={form.nom} onChangeText={set('nom')} placeholder="Dupont" style={styles.halfInput} />
          </View>
          <Input label="Email *" value={form.email} onChangeText={set('email')} keyboardType="email-address" placeholder="vous@exemple.com" />
          <Input label="Mot de passe *" value={form.password} onChangeText={set('password')} isPassword placeholder="Min. 8 caractères" />
          <Input label="Téléphone" value={form.telephone} onChangeText={set('telephone')} keyboardType="phone-pad" placeholder="+33 6 00 00 00 00" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button label="Créer mon compte" onPress={handleRegister} isLoading={isLoading} style={{ marginTop: 8 }} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Déjà un compte ? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.link}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingTop: 16, paddingBottom: 40 },
  back: { marginBottom: 32 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 30, fontWeight: '800', marginBottom: 6 },
  subtitle: { color: Colors.textMuted, fontSize: 15, marginBottom: 32 },
  form: { gap: 0 },
  row: { flexDirection: 'row', gap: 12 },
  halfInput: { flex: 1 },
  error: { color: Colors.error, fontSize: 13, textAlign: 'center', marginBottom: 8 },
  link: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  footerText: { color: Colors.textMuted, fontSize: 14 },
});
