import { createElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { directionsEmbedUrl } from '@/lib/geo';
import { DEFAULT_REGION, type PuvMapProps } from '@/components/PuvMap.types';

export function PuvMap({ markers, selectedId, routeFrom, routeTo, userLocation }: PuvMapProps) {
  const selected = markers.find((item) => item.id === selectedId);
  let src: string;

  if (routeFrom && routeTo) {
    src = directionsEmbedUrl(routeFrom, routeTo);
  } else if (routeFrom) {
    src = `https://maps.google.com/maps?q=${routeFrom.latitude},${routeFrom.longitude}&z=15&output=embed`;
  } else if (userLocation) {
    src = `https://maps.google.com/maps?q=${userLocation.latitude},${userLocation.longitude}&z=14&output=embed`;
  } else {
    const lat = selected?.latitude ?? DEFAULT_REGION.latitude;
    const lng = selected?.longitude ?? DEFAULT_REGION.longitude;
    const zoom = selected ? 16 : 12;
    src = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
  }

  return (
    <View style={styles.map}>
      {createElement('iframe', {
        src,
        title: 'pilafy Google Map',
        style: { border: 0, width: '100%', height: '100%' },
        allowFullScreen: true,
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    overflow: 'hidden',
  },
});
