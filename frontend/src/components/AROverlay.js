import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function AROverlay({ parcelles, onParcellePress }) {
  return (
    <View style={styles.container}>
      {parcelles.map((parcelle, index) => (
        <TouchableOpacity
          key={parcelle.id}
          style={[
            styles.parcelleMarker,
            { 
              top: 200 + (index * 80), // Position simulée
              left: 50 + (index * 60),
            }
          ]}
          onPress={() => onParcellePress(parcelle)}
        >
          <View style={styles.markerContent}>
            <Text style={styles.parcelleNumber}>{parcelle.numero_parcelle}</Text>
            <Text style={styles.parcelleInfo}>{parcelle.surface}m²</Text>
            <Text style={styles.parcelleStatus}>{parcelle.statut}</Text>
          </View>
          <View style={styles.markerPointer} />
        </TouchableOpacity>
      ))}
      
      {parcelles.length === 0 && (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>
            Aucune parcelle trouvée dans cette zone
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  parcelleMarker: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerContent: {
    backgroundColor: 'rgba(52, 152, 219, 0.9)',
    padding: 10,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  parcelleNumber: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  parcelleInfo: {
    color: 'white',
    fontSize: 11,
    marginTop: 2,
  },
  parcelleStatus: {
    color: 'white',
    fontSize: 10,
    marginTop: 2,
    fontStyle: 'italic',
  },
  markerPointer: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: 'rgba(52, 152, 219, 0.9)',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    borderRadius: 10,
  },
});