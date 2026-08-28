import { LinearGradient } from 'expo-linear-gradient';
import { Redirect } from 'expo-router';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppIcon } from '@/components/AppIcon';
import { BannerAd } from '@/components/BannerAd';
import { colors } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { FACEBOOK_APP_ID } from '@/lib/facebookAuth';
import { useAuth } from '@/context/AuthContext';

const META_APP_URL = `https://developers.facebook.com/apps/${FACEBOOK_APP_ID}/roles/roles/`;

export default function LoginScreen() {
  const { user, ready, signIn, signingIn, authError, facebookRedirectUri } = useAuth();

  if (!ready) return null;
  if (user) return <Redirect href="/saved" />;

  return (
    <View style={styles.screen}>
      <LinearGradient colors={[colors.black, colors.charcoal, '#3A3A3A']} style={styles.hero}>
        <AppIcon size={42} />
        <Text style={styles.brand}>pilafy</Text>
        <Text style={styles.tag}>Find public utility vehicle terminals — jeepney, Grab, airport, LRT, MRT, and more.</Text>
      </LinearGradient>

      <View style={styles.sheet}>
        <Text style={styles.heading}>Sign in to start My Commute</Text>
        <Text style={styles.copy}>Sign in with Facebook to save your commute and check in at terminals.</Text>

        <Pressable
          style={[styles.facebook, signingIn && styles.facebookDisabled]}
          onPress={() => signIn('facebook')}
          disabled={signingIn}
        >
          {signingIn ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Ionicons name="logo-facebook" size={18} color="#fff" />
          )}
          <Text style={styles.facebookText}>{signingIn ? 'Connecting to Facebook...' : 'Continue with Facebook'}</Text>
        </Pressable>

        {authError ? <Text style={styles.error}>{authError}</Text> : null}

        <View style={styles.setupBox}>
          <Text style={styles.setupTitle}>If you see “app isn’t available” on Facebook:</Text>
          <Text style={styles.setupItem}>1. Open Meta app Roles and add your Facebook account as Administrator or Tester.</Text>
          <Pressable onPress={() => Linking.openURL(META_APP_URL)}>
            <Text style={styles.setupLink}>Open Meta app roles →</Text>
          </Pressable>
          <Text style={styles.setupItem}>2. Facebook Login → Settings: enable Web OAuth Login.</Text>
          <Text style={styles.setupItem}>3. Allowed domains (for web): add localhost</Text>
          <Text style={styles.setupItem}>4. Redirect URI (if using redirect flow):</Text>
          <Text style={styles.mono}>{facebookRedirectUri}</Text>
          <Text style={styles.setupItem}>5. If the app only has “Login for Business”, create a Configuration and set EXPO_PUBLIC_FACEBOOK_CONFIG_ID in .env</Text>
        </View>
      </View>
      <BannerAd />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  hero: {
    paddingTop: 88,
    paddingHorizontal: 28,
    paddingBottom: 42,
  },
  brand: {
    marginTop: 18,
    color: colors.amber,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 1.2,
    fontFamily,
  },
  tag: {
    marginTop: 8,
    color: '#E8E8E8',
    fontSize: 16,
    lineHeight: 22,
    maxWidth: 340,
    fontFamily,
  },
  sheet: {
    flex: 1,
    padding: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.black,
    fontFamily,
  },
  copy: {
    marginTop: 8,
    marginBottom: 22,
    color: colors.slate,
    lineHeight: 20,
    fontFamily,
  },
  facebook: {
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.facebook,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  facebookDisabled: {
    opacity: 0.85,
  },
  facebookText: {
    fontWeight: '800',
    color: '#fff',
    fontSize: 15,
    fontFamily,
  },
  error: {
    marginTop: 14,
    color: colors.heavy,
    lineHeight: 18,
    fontSize: 13,
    fontFamily,
  },
  setupBox: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FFF9E6',
    gap: 6,
  },
  setupTitle: {
    fontWeight: '800',
    color: colors.black,
    fontFamily,
    marginBottom: 4,
  },
  setupItem: {
    color: colors.slate,
    fontSize: 12,
    lineHeight: 17,
    fontFamily,
  },
  setupLink: {
    color: colors.facebook,
    fontWeight: '800',
    fontSize: 13,
    marginBottom: 4,
    fontFamily,
  },
  mono: {
    fontFamily,
    color: colors.black,
    fontWeight: '700',
    fontSize: 11,
  },
});
