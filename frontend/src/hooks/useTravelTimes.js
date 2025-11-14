import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { calculateTravelTimes, fetchTravelTimes } from '../services/api.js';

export function useTravelTimes(propertyId) {
  const queryClient = useQueryClient();

  const travelTimesQuery = useQuery({
    queryKey: ['travelTimes', propertyId],
    queryFn: () => fetchTravelTimes(propertyId),
    enabled: !!propertyId,
  });

  const calculateMutation = useMutation({
    mutationFn: (payload) => calculateTravelTimes({ propertyId, ...payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['travelTimes', propertyId] });
    },
  });

  return {
    data: travelTimesQuery.data || [],
    isLoading: travelTimesQuery.isLoading || calculateMutation.isPending,
    recalculate: calculateMutation.mutateAsync,
  };
}

