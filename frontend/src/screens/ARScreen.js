import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';

import AROverlay from '../components/AROverlay';
import { searchParcelles } from '../services/api';

export default function ARScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [location, setLocation] = useState(null);
  const [parcelles, setParcelles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const { status: cameraStatus } = await Camera.requestCameraPermissionsAsync();
      const { status: locationStatus } = await Location.requestForegroundPermissionsAsync();
      
      setHasPermission(cameraStatus === 'granted' && locationStatus === 'granted');
      
      if (locationStatus === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setLocation(location);
        loadParcelles(location.coords.latitude, location.coords.longitude);
      }
    })();
  }, []);

  const loadParcelles = async (latitude, longitude) => {
    setLoading(true);
    try {
      const data = await searchParcelles(latitude, longitude);
      setParcelles(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les parcelles');
    } finally {
      setLoading(false);
    }
  };

  const handleParcellePress = (parcelle) => {
    navigation.navigate('ParcelleDetail', { parcelle });
  };

  if (hasPermission === null) {
    return <Text>Demande d'autorisation...</Text>;
  }
  if (hasPermission === false) {
    return <Text>Pas d'accès à la caméra ou à la localisation</Text>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={Camera.Constants.Type.back}>
        <SafeAreaView style={styles.overlay}>
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backButtonText}>← Retour</Text>
            </TouchableOpacity>
            <Text style={styles.status}>
              {loading ? 'Chargement...' : `${parcelles.length} parcelles trouvées`}
            </Text>
          </View>
          
          <AROverlay 
            parcelles={parcelles}
            onParcellePress={handleParcellePress}
          />
        </SafeAreaView>
      </Camera>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backButtonText: {
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  status: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});