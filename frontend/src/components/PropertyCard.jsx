import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Link as RouterLink } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';
import { useMapContext } from '../context/MapContext.jsx';
import { formatArea, formatCurrency } from '../utils/format.js';

function PropertyCard({ property, onSelect }) {
  const { setSelectedProperty, addToComparison } = useMapContext();

  const handleView = () => {
    setSelectedProperty(property);
    onSelect?.(property);
  };

  return (
    <Card
      className="property-card"
      variant="outlined"
      onClick={() => {
        setSelectedProperty(property);
        onSelect?.(property);
      }}
    >
      {property.image_url && (
        <CardMedia
          component="img"
          height="160"
          image={property.image_url}
          alt={property.title}
        />
      )}
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle1" fontWeight={600}>
            {property.title}
          </Typography>
          <FavoriteButton propertyId={property.id} />
        </Stack>
        <Typography variant="h6" color="primary" gutterBottom>
          {formatCurrency(property.price)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {property.address}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="caption" color="text.secondary">
            {property.bedrooms} bd • {property.bathrooms} ba • {formatArea(property.area_sqm)}
          </Typography>
          {property.distance_display && (
            <Typography variant="caption" color="primary" fontWeight={600}>
              • {property.distance_display} away
            </Typography>
          )}
        </Stack>
      </CardContent>
      <CardActions onClick={(event) => event.stopPropagation()}>
        <Button
          size="small"
          variant="contained"
          component={RouterLink}
          to={`/properties/${property.id}`}
          onClick={handleView}
        >
          View Details
        </Button>
        <Button size="small" variant="text" onClick={() => addToComparison(property)}>
          Compare
        </Button>
      </CardActions>
    </Card>
  );
}

export default PropertyCard;

