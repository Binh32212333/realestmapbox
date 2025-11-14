import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ComparisonTable from '../components/ComparisonTable.jsx';

function Comparison() {
  return (
    <Box className="page comparison-page">
      <Typography variant="h5" gutterBottom>
        Compare Properties
      </Typography>
      <ComparisonTable />
    </Box>
  );
}

export default Comparison;

