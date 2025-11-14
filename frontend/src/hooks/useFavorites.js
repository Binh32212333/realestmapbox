import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addFavorite, fetchFavorites, removeFavorite } from '../services/api.js';

const USER_ID = 1;

export function useFavorites() {
  const queryClient = useQueryClient();

  const favoritesQuery = useQuery({
    queryKey: ['favorites', USER_ID],
    queryFn: () => fetchFavorites(USER_ID),
  });

  const addMutation = useMutation({
    mutationFn: (propertyId) => addFavorite(USER_ID, propertyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites', USER_ID] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (propertyId) => removeFavorite(USER_ID, propertyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites', USER_ID] });
    },
  });

  return {
    favorites: favoritesQuery.data || [],
    isLoading: favoritesQuery.isLoading,
    addFavorite: addMutation.mutate,
    removeFavorite: removeMutation.mutate,
    hasFavorite: (propertyId) =>
      !!favoritesQuery.data?.some((item) => item.property_id === propertyId),
  };
}

