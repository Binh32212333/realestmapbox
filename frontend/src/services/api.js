import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  timeout: 10000,
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export async function fetchProperties(params) {
  const { data } = await api.get('/properties', { params });
  return data;
}

export async function fetchProperty(id) {
  const { data } = await api.get(`/properties/${id}`);
  return data;
}

export async function fetchNearbyProperties(params) {
  const { data } = await api.get('/properties/nearby', { params });
  return data.data;
}

export async function findHomesNearPlace(place, radius = 1000) {
  const { data } = await api.get('/properties/near-place', {
    params: { place, radius },
  });
  return data;
}

export async function fetchTravelTimes(propertyId) {
  const { data } = await api.get(`/travel-times/${propertyId}`);
  return data.data;
}

export async function calculateTravelTimes(payload) {
  const { data } = await api.post('/travel-times/calculate', payload);
  return data.data;
}

export async function fetchNeighborhood(name) {
  const { data } = await api.get(`/neighborhoods/${encodeURIComponent(name)}`);
  return data;
}

export async function fetchNeighborhoodAnalytics(name) {
  const { data } = await api.get(`/neighborhoods/${encodeURIComponent(name)}/analytics`);
  return data;
}

export async function fetchAmenities(propertyId, params) {
  const { data } = await api.get(`/amenities/${propertyId}`, { params });
  return data.data;
}

export async function fetchFavorites(userId) {
  const { data } = await api.get('/favorites', {
    params: { user_id: userId },
  });
  return data.data;
}

export async function addFavorite(userId, propertyId) {
  await api.post('/favorites', { user_id: userId, property_id: propertyId });
}

export async function removeFavorite(userId, propertyId) {
  await api.delete(`/favorites/${propertyId}`, { data: { user_id: userId } });
}

export async function searchAddress(query, limit = 5) {
  const { data } = await api.get('/geocoding/search', {
    params: { query, limit },
  });
  return data.data;
}

export async function reverseGeocode(longitude, latitude) {
  const { data } = await api.get('/geocoding/reverse', {
    params: { longitude, latitude },
  });
  return data.data;
}

export async function fetchPropertyImages(propertyId) {
  const { data } = await api.get(`/property-images/${propertyId}`);
  return data.data;
}

export default api;

