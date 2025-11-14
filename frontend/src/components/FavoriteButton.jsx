import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CircularProgress from '@mui/material/CircularProgress';
import { useFavorites } from '../hooks/useFavorites.js';

function FavoriteButton({ propertyId }) {
  const { favorites, addFavorite, removeFavorite, isLoading } = useFavorites();
  const isFavorite = favorites?.some((item) => item.property_id === propertyId);

  const handleClick = (event) => {
    event.stopPropagation();
    if (isFavorite) {
      removeFavorite(propertyId);
    } else {
      addFavorite(propertyId);
    }
  };

  return (
    <Tooltip title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}>
      <span>
        <IconButton onClick={handleClick} disabled={isLoading}>
          {isLoading ? (
            <CircularProgress size={20} />
          ) : isFavorite ? (
            <FavoriteIcon color="error" />
          ) : (
            <FavoriteBorderIcon />
          )}
        </IconButton>
      </span>
    </Tooltip>
  );
}

export default FavoriteButton;

