import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeView } from '@/components/layout/SafeView';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/colors';

export default function LoginScreen() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await login({ email: email.trim(), password });
      router.replace('/(tabs)/profil');
    } catch {
      setError('Email ou mot de passe incorrect');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeView>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>← Retour</Text>
          </TouchableOpacity>

          {/* Logo / Brand */}
          <View style={styles.brand}>
            <View style={styles.logoBox}>
              <Text style={styles.logoText}>C</Text>
            </View>
            <Text style={styles.brandName}>Cyna</Text>
          </View>

          <Text style={styles.title}>Connexion</Text>
          <Text style={styles.subtitle}>Accédez à votre espace de cybersécurité</Text>

          <View style={styles.form}>
            <Input
              label="Adresse email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="vous@exemple.com"
              autoCapitalize="none"
            />
            <Input
              label="Mot de passe"
              value={password}
              onChangeText={setPassword}
              isPassword
              placeholder="••••••••"
            />

            <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')} style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>⚠ {error}</Text>
              </View>
            ) : null}

            <Button label="Se connecter" onPress={handleLogin} isLoading={isLoading} style={styles.loginBtn} />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Pas encore de compte ?</Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={styles.footerLink}>Créer un compte →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingTop: 16, paddingBottom: 48 },
  back: { marginBottom: 24 },
  backText: { color: Colors.textMuted, fontSize: 15 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 32 },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: Colors.white, fontSize: 22, fontWeight: '800' },
  brandName: { color: Colors.text, fontSize: 22, fontWeight: '800' },
  title: { color: Colors.text, fontSize: 30, fontWeight: '800', marginBottom: 6 },
  subtitle: { color: Colors.textMuted, fontSize: 15, marginBottom: 32, lineHeight: 22 },
  form: { gap: 12 },
  forgotBtn: { alignSelf: 'flex-end', paddingVertical: 4 },
  forgotText: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
  errorBox: {
    backgroundColor: Colors.error + '20',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.error + '44',
  },
  errorText: { color: Colors.error, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  loginBtn: { marginTop: 4 },
  footer: { marginTop: 36, gap: 10, alignItems: 'center' },
  footerText: { color: Colors.textMuted, fontSize: 14 },
  footerLink: { color: Colors.primary, fontWeight: '700', fontSize: 14 },
});
