import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Produit } from '@/types/produit';

const API = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api';
const BASE = API.replace('/api', '');

export default function HomeScreen() {
  const router = useRouter();
  const [featuredProducts, setFeaturedProducts] = useState<Produit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE}/api/carrousel_produits?carrousel=/api/carrousel/2&order%5Bposition%5D=asc`, {
      headers: { Accept: 'application/ld+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const items = data?.['hydra:member'] ?? [];
        setFeaturedProducts(items.map((i: { produit: Produit }) => i.produit));
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SURVEILLANCE 24/7</Text>
          </View>
          <Text style={styles.heroTitle}>Protégez votre{'\n'}entreprise avec Cyna</Text>
          <Text style={styles.heroSubtitle}>
            SOC managé, EDR et XDR alimentés par l'IA. Détection des menaces en temps réel et réponse automatisée aux incidents.
          </Text>
          <View style={styles.heroButtons}>
            <Button label="Voir nos services" onPress={() => router.push('/(tabs)/catalogue')} style={styles.heroPrimaryBtn} />
            <TouchableOpacity style={styles.heroSecondaryBtn} onPress={() => router.push('/(tabs)/catalogue')}>
              <Text style={styles.heroSecondaryText}>En savoir plus →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { value: '500+', label: 'Clients protégés' },
            { value: '24/7', label: 'Surveillance' },
            { value: '99.9%', label: 'Disponibilité' },
          ].map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Solutions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nos solutions</Text>
          <Text style={styles.sectionSubtitle}>Une protection complète pour votre infrastructure</Text>
          {SERVICES.map((service) => (
            <TouchableOpacity
              key={service.title}
              style={styles.serviceCard}
              onPress={() => router.push('/(tabs)/catalogue')}
            >
              <View style={styles.serviceIconBox}>
                <Text style={styles.serviceIcon}>{service.icon}</Text>
              </View>
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceDesc}>{service.desc}</Text>
              </View>
              <Text style={styles.serviceArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured products */}
        {isLoading ? (
          <ActivityIndicator color={Colors.primary} style={{ marginVertical: 24 }} />
        ) : featuredProducts.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nos services phares</Text>
            {featuredProducts.map((produit) => (
              <TouchableOpacity
                key={String(produit.id)}
                style={styles.featuredCard}
                onPress={() => router.push(`/produit/${produit.id}`)}
              >
                {produit.produit_img ? (
                  <Image source={{ uri: produit.produit_img }} style={styles.featuredImg} resizeMode="cover" />
                ) : null}
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredCategory}>{produit.categorie?.nom ?? 'Service'}</Text>
                  <Text style={styles.featuredNom}>{produit.nom}</Text>
                  <Text style={styles.featuredDesc} numberOfLines={2}>{produit.description}</Text>
                  <View style={styles.featuredPriceRow}>
                    <Text style={styles.featuredPrice}>{parseFloat(produit.prix).toFixed(0)}€<Text style={styles.featuredPriceUnit}>/mois</Text></Text>
                    <Text style={styles.featuredLink}>Découvrir →</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        {/* CTA */}
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Prêt à sécuriser votre entreprise ?</Text>
          <Text style={styles.ctaSubtitle}>Rejoignez plus de 500 entreprises qui font confiance à Cyna</Text>
          <Button label="Voir le catalogue complet" onPress={() => router.push('/(tabs)/catalogue')} style={styles.ctaBtn} />
        </View>
      </ScrollView>
    </SafeView>
  );
}

const SERVICES = [
  { icon: '🔍', title: 'SOC Managé', desc: 'Surveillance 24h/24, 7j/7 — détection et réponse aux incidents en temps réel' },
  { icon: '🛡️', title: 'EDR', desc: 'Protection des endpoints avec isolation automatique et analyse comportementale' },
  { icon: '🌐', title: 'XDR', desc: 'Corrélation multi-sources : réseau, cloud, email et endpoint unifiés' },
];

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  hero: { padding: 24, paddingTop: 32, gap: 16 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary + '22',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: Colors.primary + '44',
  },
  badgeText: { color: Colors.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  heroTitle: { color: Colors.text, fontSize: 30, fontWeight: '800', lineHeight: 38 },
  heroSubtitle: { color: Colors.textMuted, fontSize: 15, lineHeight: 24 },
  heroButtons: { flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap' },
  heroPrimaryBtn: { flex: 1, minWidth: 160 },
  heroSecondaryBtn: { paddingVertical: 12 },
  heroSecondaryText: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 16 },
  statValue: { color: Colors.primary, fontSize: 22, fontWeight: '800' },
  statLabel: { color: Colors.textMuted, fontSize: 11, marginTop: 2, textAlign: 'center' },
  section: { padding: 20, gap: 12 },
  sectionTitle: { color: Colors.text, fontSize: 22, fontWeight: '800' },
  sectionSubtitle: { color: Colors.textMuted, fontSize: 14, marginBottom: 4 },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  serviceIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primary + '22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceIcon: { fontSize: 22 },
  serviceInfo: { flex: 1 },
  serviceTitle: { color: Colors.text, fontWeight: '700', fontSize: 15, marginBottom: 3 },
  serviceDesc: { color: Colors.textMuted, fontSize: 13, lineHeight: 18 },
  serviceArrow: { color: Colors.textMuted, fontSize: 22 },
  featuredCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  featuredImg: { width: '100%', height: 160 },
  featuredInfo: { padding: 16, gap: 4 },
  featuredCategory: { color: Colors.primary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  featuredNom: { color: Colors.text, fontSize: 18, fontWeight: '800' },
  featuredDesc: { color: Colors.textMuted, fontSize: 13, lineHeight: 20 },
  featuredPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  featuredPrice: { color: Colors.text, fontSize: 22, fontWeight: '800' },
  featuredPriceUnit: { color: Colors.textMuted, fontSize: 13, fontWeight: '400' },
  featuredLink: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
  cta: {
    margin: 16,
    padding: 24,
    backgroundColor: Colors.primary + '15',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary + '33',
    gap: 8,
    alignItems: 'center',
  },
  ctaTitle: { color: Colors.text, fontSize: 18, fontWeight: '800', textAlign: 'center' },
  ctaSubtitle: { color: Colors.textMuted, fontSize: 13, textAlign: 'center', lineHeight: 20 },
  ctaBtn: { marginTop: 8, width: '100%' },
});
