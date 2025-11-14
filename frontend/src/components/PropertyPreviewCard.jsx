import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Link as RouterLink } from 'react-router-dom';
import { useMapContext } from '../context/MapContext.jsx';

function PropertyPreviewCard({ property, onClose }) {
  const { addToComparison, setSelectedProperty } = useMapContext();

  const handleCompare = () => {
    addToComparison(property);
    onClose?.();
  };

  const handleView = () => {
    setSelectedProperty(property);
    onClose?.();
  };

  return (
    <Paper elevation={2} className="property-preview-card">
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        {property.title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        ${property.price?.toLocaleString()}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {property.bedrooms} bd • {property.bathrooms} ba
      </Typography>
      <Stack direction="row" spacing={1} mt={1}>
        <Button
          size="small"
          variant="contained"
          component={RouterLink}
          to={`/properties/${property.id}`}
          onClick={handleView}
        >
          Details
        </Button>
        <Button size="small" variant="outlined" onClick={handleCompare}>
          Compare
        </Button>
      </Stack>
    </Paper>
  );
}

export default PropertyPreviewCard;

