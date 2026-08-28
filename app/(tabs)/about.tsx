import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { colors } from '@/constants/theme';

export default function AboutScreen() {
  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>About</Text>
        <Text style={styles.title}>pilafy</Text>
        <Text style={styles.copy}>
          pilafy helps commuters find public utility vehicle terminals on the map — jeepney, bus, tricycle, LRT, MRT, Grab waiting areas, airports, and other PUV stops.
        </Text>
        <Text style={styles.copy}>
          See wait times and fares, report live crowd conditions, get a smart switch when a stop is packed, and keep your commute available offline.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Free to download</Text>
          <Text style={styles.cardCopy}>
            pilafy is free on Google Play. The only ad is the banner at the bottom of each screen. No pop-ups.
          </Text>
        </View>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  kicker: {
    color: colors.slate,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  title: {
    marginTop: 4,
    fontSize: 32,
    fontWeight: '900',
    color: colors.black,
  },
  copy: {
    marginTop: 12,
    color: colors.slate,
    lineHeight: 22,
    fontSize: 16,
  },
  card: {
    marginTop: 20,
    backgroundColor: colors.primarySoft,
    borderRadius: 16,
    padding: 16,
  },
  cardTitle: {
    fontWeight: '800',
    color: colors.black,
  },
  cardCopy: {
    marginTop: 6,
    color: colors.black,
    lineHeight: 20,
  },
});
