import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  AdresseForm,
  EMPTY_ADRESSE_FORM,
  formatAdresseLignes,
  toAdressePayload,
  validateAdresseForm,
} from '@/components/adresses/AdresseForm';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { createCommande } from '@/api/commandes';
import { createAdresse, getAdresses } from '@/api/adresses';
import { completeStripeSession, createStripeSession } from '@/api/stripe';
import { Adresse } from '@/types/adresse';
import { Colors } from '@/constants/colors';
import { formatPrice } from '@/utils/format';
import { getLineTotal } from '@/utils/pricing';
import { extractApiError } from '@/utils/apiError';

/** Doit correspondre au success_url renvoyé par StripeController en mode `platform: mobile`. */
const RETURN_URL = 'cyna://checkout/success';

function extractSessionId(url: string): string | null {
  const match = url.match(/[?&]session_id=([^&#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function CheckoutScreen() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [adresses, setAdresses] = useState<Adresse[]>([]);
  const [isLoadingAdresses, setIsLoadingAdresses] = useState(true);
  const [selectedAdresseId, setSelectedAdresseId] = useState<number | null>(null);
  const [useNewAdresse, setUseNewAdresse] = useState(false);
  const [form, setForm] = useState(EMPTY_ADRESSE_FORM);

  useEffect(() => {
    getAdresses()
      .then((list) => {
        setAdresses(list);
        if (list.length > 0) setSelectedAdresseId(list[0].id);
        else setUseNewAdresse(true);
      })
      .catch(() => setUseNewAdresse(true))
      .finally(() => setIsLoadingAdresses(false));
  }, []);

  const resolveAdresseIri = async (): Promise<string> => {
    if (!useNewAdresse && selectedAdresseId) {
      return `/api/adresses/${selectedAdresseId}`;
    }
    const created = await createAdresse(toAdressePayload(form));
    return `/api/adresses/${created.id}`;
  };

  const handleOrder = async () => {
    if (items.length === 0) {
      setError('Votre panier est vide.');
      return;
    }
    if (useNewAdresse) {
      const validationError = validateAdresseForm(form);
      if (validationError) {
        setError(validationError);
        return;
      }
    } else if (!selectedAdresseId) {
      setError('Sélectionnez une adresse de facturation.');
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const adresse = await resolveAdresseIri();
      const commande = await createCommande({
        adresse,
        ligneCommandes: items.map((item) => ({
          produit: `/api/produits/${item.produit.id}`,
          quantite: item.quantite,
          isAnnual: item.periodicite === 'annuel',
        })),
      });

      // La commande naît en `en_attente` : sans le paiement Stripe, le webhook
      // ne crée jamais les abonnements.
      const checkoutUrl = await createStripeSession(commande.id, items, user?.email);
      const result = await WebBrowser.openAuthSessionAsync(checkoutUrl, RETURN_URL);

      // iOS ferme la session sur le seul schéma `cyna://` : le cancel_url
      // remonte donc aussi en `success`. On discrimine sur le chemin.
      if (result.type !== 'success' || !result.url.startsWith(RETURN_URL)) {
        setError('Paiement annulé. Votre commande est en attente de règlement.');
        return;
      }

      const sessionId = extractSessionId(result.url);
      if (sessionId) {
        const { status } = await completeStripeSession(sessionId);
        if (status === 'pending') {
          setError('Le paiement n’a pas encore été confirmé par Stripe. Réessayez dans un instant.');
          return;
        }
      }

      clearCart();
      router.replace('/checkout/success');
    } catch (err) {
      setError(extractApiError(err, 'Une erreur est survenue lors de la commande.'));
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
        <Text style={styles.title}>Récapitulatif</Text>

        <Card style={styles.summary}>
          {items.map((item) => (
            <View key={`${item.produit.id}-${item.periodicite}`} style={styles.line}>
              <Text style={styles.lineNom}>
                {item.produit.nom}
                <Text style={styles.linePeriode}>
                  {item.periodicite === 'mensuel' ? '  · mensuel' : '  · annuel'}
                </Text>
              </Text>
              <Text style={styles.linePrix}>{formatPrice(getLineTotal(item))}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.line}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Adresse de facturation</Text>

        {isLoadingAdresses ? (
          <ActivityIndicator color={Colors.primary} />
        ) : (
          <View style={styles.adresseBlock}>
            {adresses.map((adresse) => {
              const isSelected = !useNewAdresse && selectedAdresseId === adresse.id;
              return (
                <TouchableOpacity
                  key={adresse.id}
                  onPress={() => {
                    setUseNewAdresse(false);
                    setSelectedAdresseId(adresse.id);
                  }}
                  activeOpacity={0.8}
                >
                  <Card style={[styles.adresseCard, isSelected && styles.adresseCardSelected]}>
                    {formatAdresseLignes(adresse).map((ligne, index) => (
                      <Text key={ligne} style={index === 0 ? styles.adresseLigne : styles.adresseMuted}>
                        {ligne}
                      </Text>
                    ))}
                  </Card>
                </TouchableOpacity>
              );
            })}

            {adresses.length > 0 && (
              <TouchableOpacity onPress={() => setUseNewAdresse((v) => !v)}>
                <Text style={styles.toggleNew}>
                  {useNewAdresse ? '← Utiliser une adresse enregistrée' : '+ Nouvelle adresse'}
                </Text>
              </TouchableOpacity>
            )}

            {useNewAdresse && (
              <View style={styles.form}>
                <AdresseForm values={form} onChange={setForm} />
              </View>
            )}
          </View>
        )}

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button label={`Payer ${formatPrice(total)}`} onPress={handleOrder} isLoading={isLoading} />
        <Text style={styles.paymentHint}>Paiement sécurisé par Stripe</Text>
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 20, paddingBottom: 40 },
  back: { marginBottom: 8 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  title: { color: Colors.text, fontSize: 28, fontWeight: '800' },
  summary: { gap: 12 },
  line: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lineNom: { color: Colors.text, fontSize: 14, flex: 1 },
  linePeriode: { color: Colors.textMuted, fontSize: 12 },
  linePrix: { color: Colors.textMuted, fontSize: 14 },
  divider: { height: 1, backgroundColor: Colors.border },
  totalLabel: { color: Colors.text, fontWeight: '700', fontSize: 16 },
  totalValue: { color: Colors.primary, fontWeight: '800', fontSize: 18 },
  sectionTitle: { color: Colors.text, fontSize: 17, fontWeight: '700' },
  adresseBlock: { gap: 10 },
  adresseCard: { gap: 2 },
  adresseCardSelected: { borderColor: Colors.primary, borderWidth: 1.5 },
  adresseLigne: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  adresseMuted: { color: Colors.textMuted, fontSize: 13 },
  toggleNew: { color: Colors.primary, fontSize: 14, fontWeight: '600', paddingVertical: 4 },
  form: { marginTop: 4 },
  error: { color: Colors.error, fontSize: 13, textAlign: 'center' },
  paymentHint: { color: Colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: -12 },
});
