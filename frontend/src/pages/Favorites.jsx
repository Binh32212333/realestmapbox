import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import PropertyCard from '../components/PropertyCard.jsx';
import { useFavorites } from '../hooks/useFavorites.js';

function Favorites() {
  const { favorites, isLoading } = useFavorites();

  if (isLoading) {
    return (
      <Box className="page favorites-page" display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="page favorites-page">
      <Typography variant="h5" gutterBottom>
        Saved Properties
      </Typography>
      {favorites.length === 0 ? (
        <Typography color="text.secondary">No favorites yet.</Typography>
      ) : (
        <Grid container spacing={2}>
          {favorites.map((favorite) => (
            <Grid item xs={12} sm={6} md={4} key={favorite.id}>
              <PropertyCard
                property={{
                  id: favorite.property_id,
                  title: favorite.title,
                  address: favorite.address,
                  price: favorite.price,
                  bedrooms: favorite.bedrooms,
                  bathrooms: favorite.bathrooms,
                  area_sqm: favorite.area_sqm,
                  type: favorite.type,
                  image_url: favorite.image_url,
                }}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default Favorites;

