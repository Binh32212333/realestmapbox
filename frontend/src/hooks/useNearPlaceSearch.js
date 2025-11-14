import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { findHomesNearPlace } from '../services/api.js';

export function useNearPlaceSearch(place, radius = 5000, enabled = false) {
  const [searchPlace, setSearchPlace] = useState(place);

  const query = useQuery({
    queryKey: ['nearPlaceSearch', searchPlace, radius],
    queryFn: () => findHomesNearPlace(searchPlace, radius),
    enabled: enabled && !!searchPlace && searchPlace.trim().length > 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    ...query,
    searchPlace,
    setSearchPlace,
    properties: query.data?.data || [],
    location: query.data?.location,
    total: query.data?.total || 0,
  };
}

