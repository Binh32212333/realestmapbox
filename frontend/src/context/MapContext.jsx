import { createContext, useContext, useMemo, useState } from 'react';

const MapContext = createContext(null);

const DEFAULT_VIEWPORT = {
  latitude: 10.77653,
  longitude: 106.700981,
  zoom: 11,
};

const DEFAULT_FILTERS = {
  price: [0, 2000000],
  bedrooms: 0,
  bathrooms: 0,
  types: [],
  districts: [],
  sort: 'newest',
};

export function MapProvider({ children }) {
  const [viewport, setViewport] = useState(DEFAULT_VIEWPORT);
  const [filters, setFiltersState] = useState(DEFAULT_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [comparison, setComparison] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [nearPlaceResults, setNearPlaceResults] = useState(null);

  const setFilters = (updates) => {
    setFiltersState((current) => ({ ...current, ...updates }));
  };

  const addToComparison = (property) => {
    setComparison((current) => {
      if (current.find((item) => item.id === property.id)) {
        return current;
      }
      if (current.length >= 3) {
        const [, ...rest] = current;
        return [...rest, property];
      }
      return [...current, property];
    });
  };

  const removeFromComparison = (propertyId) => {
    setComparison((current) => current.filter((item) => item.id !== propertyId));
  };

  const clearComparison = () => setComparison([]);

  const value = useMemo(
    () => ({
      viewport,
      setViewport,
      filters,
      setFilters,
      selectedProperty,
      setSelectedProperty,
      comparison,
      addToComparison,
      removeFromComparison,
      clearComparison,
      searchTerm,
      setSearchTerm,
      nearPlaceResults,
      setNearPlaceResults,
    }),
    [viewport, filters, selectedProperty, comparison, searchTerm, nearPlaceResults],
  );

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
}

export function useMapContext() {
  const context = useContext(MapContext);
  if (!context) {
    throw new Error('useMapContext must be used within MapProvider');
  }
  return context;
}

