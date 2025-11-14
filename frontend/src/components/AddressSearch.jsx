import { useState, useEffect, useRef } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CircularProgress from '@mui/material/CircularProgress';
import { searchAddress, findHomesNearPlace } from '../services/api.js';
import { useMapContext } from '../context/MapContext.jsx';

function AddressSearch({ onPlaceSelect, showNearbyHomes = true, radius = 5000 }) {
  const { setViewport, setSelectedProperty, setNearPlaceResults } = useMapContext();
  const [inputValue, setInputValue] = useState('');
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchingNearby, setSearchingNearby] = useState(false);
  const debounceTimer = useRef(null);

  useEffect(() => {
    if (inputValue.trim().length < 3) {
      setOptions([]);
      return;
    }

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const results = await searchAddress(inputValue, 5);
        setOptions(results || []);
      } catch (error) {
        console.error('Address search error:', error);
        setOptions([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [inputValue]);

  const handleSelect = async (event, value) => {
    if (!value) return;

    const [longitude, latitude] = value.center;
    setViewport((current) => ({
      ...current,
      longitude,
      latitude,
      zoom: 15,
      transitionDuration: 1000,
    }));
    setSelectedProperty(null);

    // If showNearbyHomes is enabled, find properties near this place
    if (showNearbyHomes && value.place_name) {
      setSearchingNearby(true);
      try {
        const result = await findHomesNearPlace(value.place_name, radius);
        // Store results in context for Home page to use
        setNearPlaceResults(result);
        if (onPlaceSelect) {
          onPlaceSelect(result);
        }
        // Auto-select first property if available
        if (result.data && result.data.length > 0) {
          setSelectedProperty(result.data[0]);
        }
      } catch (error) {
        console.error('Error finding homes near place:', error);
      } finally {
        setSearchingNearby(false);
      }
    } else if (onPlaceSelect) {
      onPlaceSelect({ location: { place_name: value.place_name, latitude, longitude }, data: [] });
    }
  };

  return (
    <Autocomplete
      freeSolo
      options={options}
      getOptionLabel={(option) => (typeof option === 'string' ? option : option.place_name || '')}
      loading={loading}
      onInputChange={(event, newInputValue) => setInputValue(newInputValue)}
      onChange={handleSelect}
      renderInput={(params) => (
        <TextField
          {...params}
          size="small"
          placeholder="Search address..."
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <>
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
                {params.InputProps.startAdornment}
              </>
            ),
            endAdornment: (
              <>
                {(loading || searchingNearby) ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      renderOption={(props, option) => (
        <li {...props} key={option.id}>
          <LocationOnIcon sx={{ mr: 1, color: 'text.secondary' }} />
          {option.place_name}
        </li>
      )}
      sx={{ minWidth: 300 }}
    />
  );
}

export default AddressSearch;

