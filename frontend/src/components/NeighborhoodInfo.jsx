import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';
import { formatCurrency, formatNumber } from '../utils/format.js';

function NeighborhoodInfo({ stats, analytics }) {
  if (!stats) return null;

  const propertyCount = Number(stats.metrics.property_count || 0);
  const totalAmenities = Object.values(stats.amenities || {}).reduce(
    (sum, value) => sum + Number(value || 0),
    0,
  );

  return (
    <Paper className="neighborhood-info" elevation={2}>
      <Typography variant="h6" gutterBottom>
        Neighborhood Overview
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">
            Average Price
          </Typography>
          <Typography variant="h6">{formatCurrency(stats.metrics.average_price)}</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">
            Avg Price / sqm
          </Typography>
          <Typography variant="h6">
            {formatCurrency(stats.metrics.average_price_per_sqm)}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">
            Listings
          </Typography>
          <Typography variant="h6">{formatNumber(propertyCount)}</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">
            Amenities Nearby
          </Typography>
          <Typography variant="h6">{formatNumber(totalAmenities)}</Typography>
        </Grid>
      </Grid>
      <Box mt={2}>
        <Typography variant="subtitle2" gutterBottom>
          Property Segments
        </Typography>
        {analytics?.propertySegments?.map((segment) => {
          const ratio = propertyCount
            ? (Number(segment.total) / propertyCount) * 100
            : 0;
          return (
            <Box key={segment.segment} mb={1}>
              <Typography variant="caption">
                {segment.segment} ({segment.total})
              </Typography>
              <LinearProgress variant="determinate" value={ratio} />
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}

export default NeighborhoodInfo;

