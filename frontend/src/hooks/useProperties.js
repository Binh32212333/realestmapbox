import { useQuery } from '@tanstack/react-query';
import { fetchProperties } from '../services/api.js';
import { useMapContext } from '../context/MapContext.jsx';

function serializeFilters(filters, searchTerm) {
  const params = {
    price_min: filters.price?.[0],
    price_max: filters.price?.[1],
    bedrooms: filters.bedrooms || undefined,
    bathrooms: filters.bathrooms || undefined,
    types: filters.types?.join(',') || undefined,
    districts: filters.districts?.join(',') || undefined,
    sort: filters.sort || 'newest',
    limit: filters.limit || 50,
    offset: filters.offset || 0,
  };

  if (searchTerm) {
    params.search = searchTerm;
  }

  return params;
}

export function usePropertiesQuery() {
  const { filters, searchTerm } = useMapContext();

  return useQuery({
    queryKey: ['properties', filters, searchTerm],
    queryFn: () => fetchProperties(serializeFilters(filters, searchTerm)),
    keepPreviousData: true,
  });
}

