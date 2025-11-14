import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import { fetchNeighborhood, fetchNeighborhoodAnalytics } from '../services/api.js';
import NeighborhoodInfo from '../components/NeighborhoodInfo.jsx';

function NeighborhoodAnalytics() {
  const { name } = useParams();

  const statsQuery = useQuery({
    queryKey: ['neighborhood', name],
    queryFn: () => fetchNeighborhood(name),
  });

  const analyticsQuery = useQuery({
    queryKey: ['neighborhood-analytics', name],
    queryFn: () => fetchNeighborhoodAnalytics(name),
  });

  if (statsQuery.isLoading || analyticsQuery.isLoading) {
    return (
      <Box className="page neighborhood-page" display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (statsQuery.isError) {
    return (
      <Box className="page neighborhood-page">
        <Typography color="error">Neighborhood not found.</Typography>
      </Box>
    );
  }

  return (
    <Box className="page neighborhood-page">
      <Typography variant="h4" gutterBottom>
        {name}
      </Typography>
      <NeighborhoodInfo stats={statsQuery.data} analytics={analyticsQuery.data} />
      <Paper className="neighborhood-trend" elevation={1}>
        <Typography variant="subtitle1" gutterBottom>
          Price Trend (monthly)
        </Typography>
        <ul className="trend-list">
          {analyticsQuery.data?.priceTrend?.map((item) => (
            <li key={item.month}>
              <span>{item.month}</span>
              <span>${Number(item.average_price).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </Paper>
    </Box>
  );
}

export default NeighborhoodAnalytics;

