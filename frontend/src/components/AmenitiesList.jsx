import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SchoolIcon from '@mui/icons-material/School';
import ParkIcon from '@mui/icons-material/Park';
import DirectionsTransitIcon from '@mui/icons-material/DirectionsTransit';
import StorefrontIcon from '@mui/icons-material/Storefront';
import RestaurantIcon from '@mui/icons-material/Restaurant';

const icons = {
  hospitals: <LocalHospitalIcon fontSize="small" />,
  schools: <SchoolIcon fontSize="small" />,
  parks: <ParkIcon fontSize="small" />,
  transport: <DirectionsTransitIcon fontSize="small" />,
  shops: <StorefrontIcon fontSize="small" />,
  food: <RestaurantIcon fontSize="small" />,
};

function AmenitiesList({ amenities }) {
  if (!amenities) return null;

  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {Object.entries(amenities).map(([key, value]) => (
        <Chip
          key={key}
          icon={icons[key]}
          label={`${key}: ${value}`}
          variant="outlined"
        />
      ))}
    </Stack>
  );
}

export default AmenitiesList;

