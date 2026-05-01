import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeView>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.badge}>Cybersécurité Managée</Text>
          <Text style={styles.title}>Protégez votre{'\n'}entreprise 24/7</Text>
          <Text style={styles.subtitle}>
            SOC, EDR et XDR managés par des experts. Surveillance continue, réponse aux incidents
            et conformité réglementaire.
          </Text>
          <Button label="Voir nos services" onPress={() => router.push('/(tabs)/catalogue')} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nos solutions</Text>
          {SERVICES.map((service) => (
            <View key={service.title} style={styles.serviceCard}>
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceDesc}>{service.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeView>
  );
}

const SERVICES = [
  { icon: '🔍', title: 'SOC Managé', desc: 'Surveillance et réponse aux incidents 24h/24, 7j/7' },
  { icon: '🛡️', title: 'EDR', desc: 'Protection des endpoints avec isolation automatique' },
  { icon: '🌐', title: 'XDR', desc: 'Corrélation des menaces multi-sources en temps réel' },
];

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  hero: { paddingVertical: 32, gap: 16 },
  badge: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: { color: Colors.text, fontSize: 32, fontWeight: '800', lineHeight: 40 },
  subtitle: { color: Colors.textMuted, fontSize: 15, lineHeight: 24 },
  section: { marginTop: 24, gap: 12 },
  sectionTitle: { color: Colors.text, fontSize: 20, fontWeight: '700', marginBottom: 4 },
  serviceCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  serviceIcon: { fontSize: 28, lineHeight: 36 },
  serviceInfo: { flex: 1 },
  serviceTitle: { color: Colors.text, fontWeight: '700', fontSize: 16, marginBottom: 4 },
  serviceDesc: { color: Colors.textMuted, fontSize: 13, lineHeight: 18 },
});
