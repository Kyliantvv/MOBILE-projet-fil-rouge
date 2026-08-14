import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { updatePassword } from '@/api/account';
import { Colors } from '@/constants/colors';
import { extractApiError, extractFieldErrors } from '@/utils/apiError';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [ancienMotDePasse, setAncien] = useState('');
  const [nouveauMotDePasse, setNouveau] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    setFieldErrors({});
    setIsLoading(true);
    try {
      await updatePassword({ ancienMotDePasse, nouveauMotDePasse, confirmation });
      setSuccess('Mot de passe mis à jour.');
      setAncien('');
      setNouveau('');
      setConfirmation('');
    } catch (err) {
      const fields = extractFieldErrors(err);
      setFieldErrors(fields);
      if (Object.keys(fields).length === 0) {
        setError(extractApiError(err, 'Impossible de modifier le mot de passe.'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Changer mon mot de passe</Text>
        <Text style={styles.hint}>Au moins 8 caractères, une majuscule et un chiffre.</Text>

        <View style={styles.form}>
          <Input
            label="Mot de passe actuel"
            value={ancienMotDePasse}
            onChangeText={setAncien}
            error={fieldErrors.ancienMotDePasse}
            isPassword
          />
          <Input
            label="Nouveau mot de passe"
            value={nouveauMotDePasse}
            onChangeText={setNouveau}
            error={fieldErrors.nouveauMotDePasse}
            isPassword
          />
          <Input
            label="Confirmer le nouveau mot de passe"
            value={confirmation}
            onChangeText={setConfirmation}
            error={fieldErrors.confirmation}
            isPassword
          />
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}

        <Button label="Enregistrer" onPress={handleSubmit} isLoading={isLoading} />
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 4 },
  back: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  hint: { color: Colors.textMuted, fontSize: 13, marginTop: -8 },
  form: { marginTop: 4 },
  error: { color: Colors.error, fontSize: 13, textAlign: 'center' },
  success: { color: Colors.success, fontSize: 13, textAlign: 'center' },
});
