import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

export function BannerAd() {
  return (
    <View style={styles.wrap} accessibilityLabel="Advertisement">
      <LinearGradient colors={[colors.black, colors.charcoal]} style={styles.banner}>
        <Text style={styles.kicker}>Ad</Text>
        <Text style={styles.title}>pilafy stays free with a single bottom banner</Text>
        <Text style={styles.meta}>Replace with AdMob banner ID before Play Store release</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 10,
    backgroundColor: colors.header,
  },
  banner: {
    minHeight: 50,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  kicker: {
    color: colors.amber,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  meta: {
    color: '#A3A3A3',
    fontSize: 10,
    marginTop: 2,
  },
});
