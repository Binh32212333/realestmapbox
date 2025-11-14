import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import FilterBar from '../components/FilterBar.jsx';
import MapView from '../components/Map.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import PropertyDetails from '../components/PropertyDetails.jsx';
import { usePropertiesQuery } from '../hooks/useProperties.js';
import { useMapContext } from '../context/MapContext.jsx';

function Home() {
  const { data, isLoading } = usePropertiesQuery();
  const { selectedProperty, setSelectedProperty, nearPlaceResults, setNearPlaceResults } = useMapContext();

  // Use near-place search results if available, otherwise use regular properties
  const properties = nearPlaceResults?.data || data?.data || [];
  const isNearPlaceSearch = !!nearPlaceResults;

  useEffect(() => {
    if (!properties.length) return;
    const exists = selectedProperty
      ? properties.some((item) => item.id === selectedProperty.id)
      : false;
    if (!exists) {
      setSelectedProperty(properties[0]);
    }
  }, [selectedProperty, properties, setSelectedProperty]);

  return (
    <Box className="page home-page">
      <aside className="home-sidebar">
        <FilterBar />
      </aside>
      <Divider orientation="vertical" flexItem />
      <section className="home-map">
        <MapView properties={properties} isLoading={isLoading} />
      </section>
      <Divider orientation="vertical" flexItem />
      <aside className="home-details">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography variant="subtitle1">
            {properties.length} results
          </Typography>
          {isNearPlaceSearch && nearPlaceResults?.location && (
            <Chip
              label={`Near ${nearPlaceResults.location.place_name}`}
              size="small"
              color="primary"
              onDelete={() => setNearPlaceResults(null)}
            />
          )}
        </Box>
        {isLoading && <CircularProgress />}
        <List className="property-list">
          {properties.map((property) => (
            <ListItem key={property.id} disableGutters>
              <PropertyCard property={property} onSelect={() => setSelectedProperty(property)} />
            </ListItem>
          ))}
        </List>
        <PropertyDetails property={selectedProperty} />
      </aside>
    </Box>
  );
}

export default Home;

