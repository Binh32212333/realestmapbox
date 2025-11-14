import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import PropertyDetails from '../components/PropertyDetails.jsx';
import NeighborhoodInfo from '../components/NeighborhoodInfo.jsx';
import PropertyLocationMap from '../components/PropertyLocationMap.jsx';
import { fetchNeighborhood, fetchNeighborhoodAnalytics, fetchProperty } from '../services/api.js';

function PropertyDetail() {
  const { id } = useParams();

  const propertyQuery = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id),
  });

  const neighborhoodQuery = useQuery({
    queryKey: ['neighborhood', propertyQuery.data?.district],
    queryFn: () => fetchNeighborhood(propertyQuery.data.district),
    enabled: !!propertyQuery.data?.district,
  });

  const analyticsQuery = useQuery({
    queryKey: ['neighborhood-analytics', propertyQuery.data?.district],
    queryFn: () => fetchNeighborhoodAnalytics(propertyQuery.data.district),
    enabled: !!propertyQuery.data?.district,
  });

  if (propertyQuery.isLoading) {
    return (
      <Box className="page property-detail-page" display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (propertyQuery.isError) {
    return (
      <Box className="page property-detail-page">
        <Typography color="error">Failed to load property.</Typography>
      </Box>
    );
  }

  const property = propertyQuery.data;

  return (
    <Box className="page property-detail-page">
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <PropertyDetails property={property} />
        </Grid>
        <Grid item xs={12} md={4}>
          <NeighborhoodInfo stats={neighborhoodQuery.data} analytics={analyticsQuery.data} />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Location
          </Typography>
          <PropertyLocationMap property={property} />
        </Grid>
      </Grid>
    </Box>
  );
}

export default PropertyDetail;

