import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSelector } from 'react-redux';
import darkMap from '../config/darkMapStyle.json';
import { RootState } from '../redux/store';

const { width, height } = Dimensions.get('window');

export default function MapDisplay({ isDark }: { isDark: boolean }) {
  const selectedPlace = useSelector((s: RootState) => s.search.selectedPlace);
  const details = useSelector((s: RootState) => s.search.placeDetails);

  const lat = details?.geometry?.location?.lat || selectedPlace?.details?.geometry?.location?.lat || 28.6139;
  const lng = details?.geometry?.location?.lng || selectedPlace?.details?.geometry?.location?.lng || 77.2090;

  const region = {
    latitude: lat,
    longitude: lng,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={region}
        region={region}
        customMapStyle={isDark ? darkMap as any : []}
        showsUserLocation={true}
      >
        <Marker coordinate={{ latitude: lat, longitude: lng }} />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 12 },
  map: { width, height: height * 0.45, borderRadius: 14, overflow: 'hidden' }
});
