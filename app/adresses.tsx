import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  AdresseForm,
  AdresseFormValues,
  EMPTY_ADRESSE_FORM,
  adresseToForm,
  formatAdresseLignes,
  toAdressePayload,
  validateAdresseForm,
} from '@/components/adresses/AdresseForm';
import { createAdresse, deleteAdresse, getAdresses, updateAdresse } from '@/api/adresses';
import { Adresse } from '@/types/adresse';
import { Colors } from '@/constants/colors';
import { extractApiError, extractFieldErrors } from '@/utils/apiError';

type Mode = { kind: 'list' } | { kind: 'create' } | { kind: 'edit'; adresse: Adresse };

export default function AdressesScreen() {
  const router = useRouter();
  const [adresses, setAdresses] = useState<Adresse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<Mode>({ kind: 'list' });
  const [form, setForm] = useState<AdresseFormValues>(EMPTY_ADRESSE_FORM);

  const load = () => {
    setIsLoading(true);
    getAdresses()
      .then(setAdresses)
      .catch((err) => setError(extractApiError(err, 'Impossible de charger les adresses')))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setError('');
    setFieldErrors({});
    setForm(EMPTY_ADRESSE_FORM);
    setMode({ kind: 'create' });
  };

  const openEdit = (adresse: Adresse) => {
    setError('');
    setFieldErrors({});
    setForm(adresseToForm(adresse));
    setMode({ kind: 'edit', adresse });
  };

  const backToList = () => {
    setError('');
    setFieldErrors({});
    setMode({ kind: 'list' });
  };

  const handleSave = async () => {
    const validationError = validateAdresseForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSaving(true);
    setError('');
    setFieldErrors({});
    try {
      const payload = toAdressePayload(form);
      if (mode.kind === 'edit') {
        await updateAdresse(mode.adresse.id, payload);
      } else {
        await createAdresse(payload);
      }
      backToList();
      load();
    } catch (err) {
      const fields = extractFieldErrors(err);
      setFieldErrors(fields);
      if (Object.keys(fields).length === 0) {
        setError(extractApiError(err, "Impossible d'enregistrer l'adresse."));
      }
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = (adresse: Adresse) => {
    Alert.alert(
      'Supprimer cette adresse ?',
      formatAdresseLignes(adresse).join('\n'),
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAdresse(adresse.id);
              load();
            } catch (err) {
              setError(extractApiError(err, "Impossible de supprimer l'adresse."));
            }
          },
        },
      ]
    );
  };

  const isForm = mode.kind !== 'list';

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => (isForm ? backToList() : router.back())} style={styles.backBtn}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          {mode.kind === 'create' ? 'Nouvelle adresse' : mode.kind === 'edit' ? "Modifier l'adresse" : 'Mes adresses'}
        </Text>

        {isForm ? (
          <>
            <AdresseForm values={form} onChange={setForm} errors={fieldErrors} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Button label="Enregistrer" onPress={handleSave} isLoading={isSaving} />
          </>
        ) : isLoading ? (
          <ActivityIndicator color={Colors.primary} size="large" style={styles.loader} />
        ) : (
          <>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            {adresses.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>📍</Text>
                <Text style={styles.emptyTitle}>Aucune adresse</Text>
                <Text style={styles.emptySubtitle}>Ajoutez une adresse pour accélérer vos commandes</Text>
              </View>
            ) : (
              adresses.map((adresse) => (
                <Card key={adresse.id} style={styles.card}>
                  {formatAdresseLignes(adresse).map((ligne, index) => (
                    <Text key={ligne} style={index === 0 ? styles.cardTitle : styles.cardLigne}>
                      {ligne}
                    </Text>
                  ))}
                  {adresse.telephone ? <Text style={styles.cardLigne}>{adresse.telephone}</Text> : null}
                  <View style={styles.cardActions}>
                    <TouchableOpacity onPress={() => openEdit(adresse)}>
                      <Text style={styles.actionEdit}>Modifier</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => confirmDelete(adresse)}>
                      <Text style={styles.actionDelete}>Supprimer</Text>
                    </TouchableOpacity>
                  </View>
                </Card>
              ))
            )}

            <Button label="+ Ajouter une adresse" onPress={openCreate} variant="outline" />
          </>
        )}
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 4 },
  back: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 26, fontWeight: '800' },
  loader: { marginTop: 40 },
  card: { gap: 3 },
  cardTitle: { color: Colors.text, fontSize: 15, fontWeight: '700' },
  cardLigne: { color: Colors.textMuted, fontSize: 13 },
  cardActions: { flexDirection: 'row', gap: 20, marginTop: 10 },
  actionEdit: { color: Colors.primary, fontSize: 14, fontWeight: '600' },
  actionDelete: { color: Colors.error, fontSize: 14, fontWeight: '600' },
  empty: { alignItems: 'center', gap: 6, paddingVertical: 40 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '700' },
  emptySubtitle: { color: Colors.textMuted, fontSize: 14, textAlign: 'center' },
  error: { color: Colors.error, fontSize: 13, textAlign: 'center' },
});
