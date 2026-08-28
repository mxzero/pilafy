import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { colors, nightColors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useSaved } from '@/context/SavedContext';
import { useSettings } from '@/context/SettingsContext';

export default function MenuScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { savedTerminals, offlineReady } = useSaved();
  const { nightMode, commuteAlerts, toggleNightMode, toggleAlerts } = useSettings();
  const palette = nightMode ? nightColors : colors;

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.profile, { backgroundColor: palette.card, borderColor: palette.line }]}>
          {user?.photo ? (
            <Image source={{ uri: user.photo }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.initial}>{(user?.name ?? 'P').slice(0, 1)}</Text>
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: palette.text }]}>{user?.name}</Text>
            <Text style={[styles.email, { color: palette.muted }]}>{user?.email}</Text>
            <Text style={styles.provider}>Signed in with Facebook</Text>
          </View>
        </View>

        <Pressable style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]} onPress={() => router.push('/map')}>
          <Ionicons name="map" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>Map</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>Route search and nearby terminals</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={palette.muted} />
        </Pressable>

        <Pressable style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]} onPress={() => router.push('/saved')}>
          <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>My Commute</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>{savedTerminals.length} terminals on your dashboard</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={palette.muted} />
        </Pressable>

        <Pressable style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]} onPress={() => router.push('/(tabs)/search')}>
          <Ionicons name="search" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>Search terminals</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>Jeepney, Grab, airport, LRT, MRT, and more</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={palette.muted} />
        </Pressable>

        <Pressable style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]} onPress={() => router.push('/(tabs)/about')}>
          <Ionicons name="information-circle" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>About</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>What pilafy is for</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={palette.muted} />
        </Pressable>

        <View style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <Ionicons name="moon" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>Night mode</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>Darker theme plus night safety cues</Text>
          </View>
          <Switch value={nightMode} onValueChange={toggleNightMode} thumbColor={colors.amber} />
        </View>

        <View style={[styles.row, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <Ionicons name="notifications" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: palette.text }]}>Commute alerts</Text>
            <Text style={[styles.rowMeta, { color: palette.muted }]}>Delays and closures on saved stops</Text>
          </View>
          <Switch value={commuteAlerts} onValueChange={toggleAlerts} thumbColor={colors.amber} />
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>{offlineReady ? 'Offline commute is ready' : 'Offline commute'}</Text>
          <Text style={styles.noteCopy}>
            Saved terminals, nearby alternatives, wait times, and fares stay on this phone for underground stations and weak signal.
          </Text>
        </View>

        <Pressable style={styles.logout} onPress={signOut}>
          <Text style={styles.logoutText}>Sign out</Text>
        </Pressable>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  profile: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: colors.black,
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  email: {
    marginTop: 2,
    color: colors.muted,
  },
  provider: {
    marginTop: 6,
    color: colors.slate,
    fontWeight: '700',
    fontSize: 12,
  },
  row: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 10,
  },
  rowTitle: {
    fontWeight: '800',
    color: colors.text,
  },
  rowMeta: {
    color: colors.muted,
    marginTop: 2,
  },
  note: {
    marginTop: 12,
    backgroundColor: colors.primarySoft,
    borderRadius: 16,
    padding: 16,
  },
  noteTitle: {
    fontWeight: '800',
    color: colors.black,
  },
  noteCopy: {
    marginTop: 6,
    color: colors.black,
    lineHeight: 20,
  },
  logout: {
    marginTop: 24,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.heavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: colors.heavy,
    fontWeight: '800',
  },
});
