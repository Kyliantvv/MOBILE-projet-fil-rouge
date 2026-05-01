import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Page introuvable' }} />
      <View style={styles.container}>
        <Text style={styles.icon}>404</Text>
        <Text style={styles.title}>Page introuvable</Text>
        <Link href="/(tabs)" style={styles.link}>
          Retour à l'accueil
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: 20 },
  icon: { color: Colors.primary, fontSize: 48, fontWeight: '800', marginBottom: 12 },
  title: { color: Colors.text, fontSize: 22, fontWeight: '700', marginBottom: 20 },
  link: { color: Colors.primary, fontWeight: '600', fontSize: 16 },
});
