import Map, { Marker, NavigationControl } from 'react-map-gl/mapbox';
import RoomIcon from '@mui/icons-material/Room';
import 'mapbox-gl/dist/mapbox-gl.css';
import { getMapboxToken, getMapStyle } from '../services/mapbox.js';

function PropertyLocationMap({ property }) {
  if (!property) return null;

  return (
    <div className="property-location-map">
      <Map
        mapboxAccessToken={getMapboxToken()}
        mapStyle={getMapStyle('streets-v12')}
        initialViewState={{
          latitude: property.latitude,
          longitude: property.longitude,
          zoom: 13,
        }}
        style={{ width: '100%', height: 320 }}
      >
        <NavigationControl position="top-left" />
        <Marker latitude={property.latitude} longitude={property.longitude} anchor="bottom">
          <RoomIcon color="error" />
        </Marker>
      </Map>
    </div>
  );
}

export default PropertyLocationMap;

