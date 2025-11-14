import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import { formatDuration } from '../services/mapbox.js';

const destinationLabels = {
  city_center: 'City Center',
  airport: 'Airport',
  train_station: 'Train Station',
};

function TravelTimeList({ travelTimes, isLoading }) {
  if (isLoading) {
    return (
      <Stack direction="row" spacing={1}>
        <Skeleton variant="rounded" width={100} height={32} />
        <Skeleton variant="rounded" width={120} height={32} />
        <Skeleton variant="rounded" width={90} height={32} />
      </Stack>
    );
  }

  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {travelTimes.map((item) => (
        <Chip
          key={item.destination}
          label={`${destinationLabels[item.destination] || item.destination}: ${formatDuration(
            item.travel_time_minutes,
          )}`}
          color={
            item.travel_time_minutes < 20
              ? 'success'
              : item.travel_time_minutes < 40
              ? 'warning'
              : 'error'
          }
        />
      ))}
    </Stack>
  );
}

export default TravelTimeList;

