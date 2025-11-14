import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import { useMapContext } from '../context/MapContext.jsx';
import { formatArea, formatCurrency } from '../utils/format.js';

function ComparisonTable() {
  const { comparison, removeFromComparison, clearComparison } = useMapContext();

  if (!comparison.length) {
    return <Paper className="comparison-empty">Add properties to compare from the map.</Paper>;
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Property</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Bedrooms</TableCell>
            <TableCell>Bathrooms</TableCell>
            <TableCell>Area</TableCell>
            <TableCell>Type</TableCell>
            <TableCell align="right">
              <Button size="small" onClick={clearComparison}>
                Clear
              </Button>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {comparison.map((property) => (
            <TableRow key={property.id}>
              <TableCell>
                <Button component={RouterLink} to={`/properties/${property.id}`}>
                  {property.title}
                </Button>
              </TableCell>
              <TableCell>{formatCurrency(property.price)}</TableCell>
              <TableCell>{property.bedrooms}</TableCell>
              <TableCell>{property.bathrooms}</TableCell>
              <TableCell>{formatArea(property.area_sqm)}</TableCell>
              <TableCell>{property.type}</TableCell>
              <TableCell align="right">
                <IconButton onClick={() => removeFromComparison(property.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ComparisonTable;

