import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useMapContext } from '../context/MapContext.jsx';

const propertyTypes = ['house', 'apartment', 'condo', 'land'];

function FilterBar() {
  const { filters, setFilters } = useMapContext();
  const [priceRange, setPriceRange] = useState(filters.price);
  const [bedrooms, setBedrooms] = useState(filters.bedrooms);
  const [bathrooms, setBathrooms] = useState(filters.bathrooms);
  const [types, setTypes] = useState(filters.types);
  const [districts, setDistricts] = useState(filters.districts.join(', '));
  const [sort, setSort] = useState(filters.sort);

  useEffect(() => {
    setFilters({
      price: priceRange,
      bedrooms,
      bathrooms,
      types,
      districts: districts
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      sort,
    });
  }, [priceRange, bedrooms, bathrooms, types, districts, sort, setFilters]);

  return (
    <Box className="filter-bar">
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Price range
        </Typography>
        <Slider
          value={priceRange}
          onChange={(_event, value) => setPriceRange(value)}
          valueLabelDisplay="auto"
          min={0}
          max={2000000}
          step={50000}
        />
        <Stack direction="row" spacing={2}>
          <TextField
            label="Min"
            size="small"
            type="number"
            value={priceRange[0]}
            onChange={(event) =>
              setPriceRange(([_, max]) => [Number(event.target.value), max])
            }
          />
          <TextField
            label="Max"
            size="small"
            type="number"
            value={priceRange[1]}
            onChange={(event) =>
              setPriceRange(([min]) => [min, Number(event.target.value)])
            }
          />
        </Stack>
      </Box>
      <Divider />
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Bedrooms
        </Typography>
        <ToggleButtonGroup
          value={bedrooms}
          exclusive
          onChange={(_event, value) => value !== null && setBedrooms(value)}
        >
          {[0, 1, 2, 3, 4].map((value) => (
            <ToggleButton key={value} value={value}>
              {value === 0 ? 'Any' : `${value}+`}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Bathrooms
        </Typography>
        <ToggleButtonGroup
          value={bathrooms}
          exclusive
          onChange={(_event, value) => value !== null && setBathrooms(value)}
        >
          {[0, 1, 2, 3].map((value) => (
            <ToggleButton key={value} value={value}>
              {value === 0 ? 'Any' : `${value}+`}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
      <Divider />
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Property Type
        </Typography>
        <ToggleButtonGroup
          value={types}
          onChange={(_event, value) => setTypes(value)}
        >
          {propertyTypes.map((type) => (
            <ToggleButton key={type} value={type}>
              {type}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
      <Divider />
      <TextField
        label="Districts"
        helperText="Comma separated"
        size="small"
        value={districts}
        onChange={(event) => setDistricts(event.target.value)}
      />
      <FormControl size="small">
        <InputLabel id="sort-label">Sort by</InputLabel>
        <Select
          labelId="sort-label"
          label="Sort by"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="price-low">Price: Low to High</MenuItem>
          <MenuItem value="price-high">Price: High to Low</MenuItem>
          <MenuItem value="distance-asc">Distance</MenuItem>
        </Select>
      </FormControl>
      <Button variant="outlined" onClick={() => setFilters({ offset: 0 })}>
        Apply Filters
      </Button>
    </Box>
  );
}

export default FilterBar;

