import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import ShareIcon from '@mui/icons-material/Share';
import { formatArea, formatCurrency } from '../utils/format.js';
import TravelTimeList from './TravelTimeList.jsx';
import AmenitiesList from './AmenitiesList.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import ImageCarousel from './ImageCarousel.jsx';
import { useTravelTimes } from '../hooks/useTravelTimes.js';

function PropertyDetails({ property }) {
  const { data: travelTimes, isLoading, recalculate } = useTravelTimes(property?.id);

  if (!property) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: property.title,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Paper className="property-details" elevation={2}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <ImageCarousel images={property.images || (property.image_url ? [{ image_url: property.image_url }] : [])} />
        </Grid>
        <Grid item xs={12} md={5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" fontWeight={600}>
              {property.title}
            </Typography>
            <FavoriteButton propertyId={property.id} />
          </Stack>
          <Typography variant="h6" color="primary" gutterBottom>
            {formatCurrency(property.price)}
          </Typography>
          <Typography variant="body1">{property.address}</Typography>
          <Typography variant="body2" color="text.secondary">
            {property.bedrooms} bedrooms • {property.bathrooms} bathrooms • {formatArea(property.area_sqm)}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" gutterBottom>
            Travel Times
          </Typography>
          <TravelTimeList travelTimes={travelTimes} isLoading={isLoading} />
          <Button
            size="small"
            variant="text"
            onClick={() => recalculate({})}
            sx={{ mt: 1 }}
          >
            Refresh travel times
          </Button>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" gutterBottom>
            Nearby Amenities
          </Typography>
          <AmenitiesList amenities={property.amenities} />
          <Divider sx={{ my: 2 }} />
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              color="primary"
              href={property.agent_phone ? `tel:${property.agent_phone}` : undefined}
              disabled={!property.agent_phone}
            >
              Contact Agent
            </Button>
            <Button variant="outlined" startIcon={<ShareIcon />} onClick={handleShare}>
              Share
            </Button>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle1" gutterBottom>
            Description
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {property.description}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default PropertyDetails;

