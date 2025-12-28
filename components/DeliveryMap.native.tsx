import React from 'react';
import MapView, { Marker } from 'react-native-maps';

export default function DeliveryMap({ lat, lng }: { lat: number; lng: number }) {
  return (
    <MapView
      style={{ width: '100%', height: '100%' }}
      initialRegion={{
        latitude: lat,
        longitude: lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker coordinate={{ latitude: lat, longitude: lng }} title="Customer Location" />
    </MapView>
  );
}