import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView from 'react-native-maps'; 
import {MapPressEvent,Marker} from 'react-native-maps';
import { useState } from 'react';

export default function Map(){
    type LatLng = {
        latitude: number;
        longitude: number;
    };
    const [marker, setMarker] = useState<LatLng | null>(null);
    const handleMapPress = async (e: MapPressEvent)=>{
        const { latitude, longitude } = e.nativeEvent.coordinate;
        setMarker({latitude, longitude});
        console.log({latitude, longitude});
    }
    const indiaRegion = {
        latitude: 20.5937,
        longitude: 78.9629,
        latitudeDelta: 20,
        longitudeDelta: 20,
    };
  return (
    <View style={styles.container}>
      <MapView 
        onPress={handleMapPress}
        initialRegion={indiaRegion}
        style={styles.map}
        >
        {marker && (
          <Marker
            coordinate={marker}
          />
        )}
      </MapView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});