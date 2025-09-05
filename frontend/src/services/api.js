import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const searchParcelles = async (latitude, longitude, rayon = 100) => {
  try {
    const response = await api.get('/parcelles/search', {
      params: { latitude, longitude, rayon }
    });
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la recherche de parcelles:', error);
    throw error;
  }
};

export const getParcelleDetails = async (parcelleId) => {
  try {
    const response = await api.get(`/parcelles/${parcelleId}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des détails:', error);
    throw error;
  }
};

export const getParcelleDocuments = async (parcelleId) => {
  try {
    const response = await api.get(`/parcelles/${parcelleId}/documents`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des documents:', error);
    throw error;
  }
};