import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { updateMe } from '@/api/auth';
import { Colors } from '@/constants/colors';

export default function EditProfilScreen() {
  const { user, refreshUser } = useAuth();
  const router = useRouter();

  const [nom, setNom] = useState(user?.nom ?? '');
  const [numero, setNumero] = useState(user?.numero ?? '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    setError('');
    setSuccess(false);

    if (nom.trim().length < 2) {
      setError('Le nom doit contenir au moins 2 caractères.');
      return;
    }

    setIsLoading(true);
    try {
      await updateMe({ nom: nom.trim(), numero: numero.trim() || undefined });
      await refreshUser();
      setSuccess(true);
      setTimeout(() => router.back(), 1200);
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
      setError(msg ?? 'Une erreur est survenue.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeView>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.back}>← Retour</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Modifier mon profil</Text>
          <Text style={styles.subtitle}>Mettez à jour vos informations personnelles</Text>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Nom complet</Text>
              <TextInput
                style={styles.input}
                value={nom}
                onChangeText={setNom}
                placeholder="Votre nom"
                placeholderTextColor={Colors.textMuted}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputDisabled}>
                <Text style={styles.inputDisabledText}>{user?.email}</Text>
              </View>
              <Text style={styles.hint}>L'email ne peut pas être modifié ici.</Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Téléphone</Text>
              <TextInput
                style={styles.input}
                value={numero}
                onChangeText={setNumero}
                placeholder="0612345678"
                placeholderTextColor={Colors.textMuted}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {success ? (
            <View style={styles.successBox}>
              <Text style={styles.successText}>✓ Profil mis à jour avec succès !</Text>
            </View>
          ) : null}

          <Button label="Enregistrer les modifications" onPress={handleSave} isLoading={isLoading} style={styles.btn} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingBottom: 40, gap: 20 },
  backBtn: { marginBottom: 4 },
  back: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  subtitle: { color: Colors.textMuted, fontSize: 14, marginTop: -8 },
  form: { gap: 16 },
  field: { gap: 6 },
  label: { color: Colors.textMuted, fontSize: 13, fontWeight: '600' },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    color: Colors.text,
    fontSize: 15,
  },
  inputDisabled: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
  },
  inputDisabledText: { color: Colors.textMuted, fontSize: 15 },
  hint: { color: Colors.textMuted, fontSize: 11 },
  errorBox: {
    backgroundColor: Colors.error + '18',
    borderWidth: 1,
    borderColor: Colors.error + '44',
    borderRadius: 10,
    padding: 12,
  },
  errorText: { color: Colors.error, fontSize: 13 },
  successBox: {
    backgroundColor: Colors.success + '18',
    borderWidth: 1,
    borderColor: Colors.success + '44',
    borderRadius: 10,
    padding: 12,
  },
  successText: { color: Colors.success, fontSize: 13, fontWeight: '600' },
  btn: { marginTop: 4 },
});
