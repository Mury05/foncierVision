import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ParcelleDetailScreen({ route, navigation }) {
  const { parcelle } = route.params;

  const getStatusColor = (status) => {
    switch (status) {
      case 'libre': return '#27ae60';
      case 'occupé': return '#e74c3c';
      case 'litige': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Parcelle {parcelle.numero_parcelle}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(parcelle.statut) }]}>
            <Text style={styles.statusText}>{parcelle.statut.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations générales</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Surface :</Text>
            <Text style={styles.value}>{parcelle.surface} m²</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Prix au m² :</Text>
            <Text style={styles.value}>{parcelle.prix_m2 ? `${parcelle.prix_m2}€` : 'Non défini'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Description :</Text>
            <Text style={styles.value}>{parcelle.description || 'Aucune description'}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propriétaire</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Nom :</Text>
            <Text style={styles.value}>{parcelle.proprietaire.nom} {parcelle.proprietaire.prenom}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Adresse :</Text>
            <Text style={styles.value}>{parcelle.proprietaire.adresse}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Localisation</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Latitude :</Text>
            <Text style={styles.value}>{parcelle.coordonnees.latitude}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Longitude :</Text>
            <Text style={styles.value}>{parcelle.coordonnees.longitude}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Documents</Text>
          {parcelle.documents.length > 0 ? (
            parcelle.documents.map((doc, index) => (
              <TouchableOpacity key={index} style={styles.documentItem}>
                <Text style={styles.documentText}>📄 {doc}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noDocuments}>Aucun document disponible</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    width: 100,
  },
  value: {
    fontSize: 14,
    color: '#2c3e50',
    flex: 1,
    fontWeight: '500',
  },
  documentItem: {
    backgroundColor: '#ecf0f1',
    padding: 10,
    borderRadius: 5,
    marginBottom: 5,
  },
  documentText: {
    fontSize: 14,
    color: '#2c3e50',
  },
  noDocuments: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
});