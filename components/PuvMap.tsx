import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Platform, StyleSheet } from 'react-native';

import { colors } from '@/constants/theme';
import { DEFAULT_REGION, type PuvMapProps } from '@/components/PuvMap.types';

export function PuvMap({
  markers,
  selectedId,
  onMarkerPress,
  onMapPress,
  userLocation,
  routeFrom,
  routeTo,
  routeCoordinates,
}: PuvMapProps) {
  const center = routeFrom ?? userLocation;

  return (
    <MapView
      style={styles.map}
      provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
      initialRegion={
        center
          ? { ...DEFAULT_REGION, latitude: center.latitude, longitude: center.longitude, latitudeDelta: 0.08, longitudeDelta: 0.06 }
          : DEFAULT_REGION
      }
      showsUserLocation
      showsMyLocationButton
      onPress={(event) => {
        const coord = event.nativeEvent.coordinate;
        onMapPress?.({ latitude: coord.latitude, longitude: coord.longitude });
      }}
    >
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          title={marker.title}
          description={marker.description}
          pinColor={marker.id === selectedId ? colors.amber : marker.color}
          onPress={() => onMarkerPress(marker.id)}
        />
      ))}
      {routeFrom ? (
        <Marker coordinate={routeFrom} title="From" pinColor={colors.light} />
      ) : null}
      {routeTo ? (
        <Marker coordinate={routeTo} title="To" pinColor={colors.heavy} />
      ) : null}
      {routeCoordinates && routeCoordinates.length > 1 ? (
        <Polyline coordinates={routeCoordinates} strokeColor={colors.amber} strokeWidth={4} />
      ) : routeFrom && routeTo ? (
        <Polyline coordinates={[routeFrom, routeTo]} strokeColor={colors.amber} strokeWidth={4} />
      ) : null}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
