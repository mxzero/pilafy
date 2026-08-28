import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { BannerAd } from '@/components/BannerAd';
import { colors, nightColors } from '@/constants/theme';
import { useSettings } from '@/context/SettingsContext';

export function AppScreen({
  children,
  chrome = true,
}: {
  children: React.ReactNode;
  chrome?: boolean;
}) {
  const { nightMode } = useSettings();
  const palette = nightMode ? nightColors : colors;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.header }]} edges={chrome ? ['top', 'left', 'right'] : ['left', 'right']}>
      {chrome ? <AppHeader /> : null}
      <View style={[styles.body, { backgroundColor: palette.bg }]}>{children}</View>
      <BannerAd />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.header,
  },
  body: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
