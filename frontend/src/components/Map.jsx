import { useMemo, useState } from 'react';
import Map, {
  NavigationControl,
  GeolocateControl,
  ScaleControl,
  Source,
  Layer,
  Popup,
} from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { getMapStyle, getMapboxToken } from '../services/mapbox.js';
import { useMapContext } from '../context/MapContext.jsx';
import PropertyPreviewCard from './PropertyPreviewCard.jsx';

const clusterLayer = {
  id: 'clusters',
  type: 'circle',
  source: 'properties',
  filter: ['has', 'point_count'],
  paint: {
    'circle-color': [
      'step',
      ['get', 'point_count'],
      '#64b5f6',
      25,
      '#1976d2',
      100,
      '#0d47a1',
    ],
    'circle-radius': [
      'step',
      ['get', 'point_count'],
      15,
      25,
      20,
      100,
      30,
    ],
    'circle-opacity': 0.85,
  },
};

const clusterCountLayer = {
  id: 'cluster-count',
  type: 'symbol',
  source: 'properties',
  filter: ['has', 'point_count'],
  layout: {
    'text-field': ['get', 'point_count_abbreviated'],
    'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
    'text-size': 12,
  },
  paint: {
    'text-color': '#fff',
  },
};

const unclusteredPointLayer = {
  id: 'unclustered-point',
  type: 'circle',
  source: 'properties',
  filter: ['!', ['has', 'point_count']],
  paint: {
    'circle-color': [
      'step',
      ['get', 'price'],
      '#2e7d32',
      200000,
      '#ffb300',
      500000,
      '#d32f2f',
    ],
    'circle-radius': 10,
    'circle-stroke-width': 1,
    'circle-stroke-color': '#fff',
  },
};

const heatmapLayer = {
  id: 'price-heatmap',
  type: 'heatmap',
  source: 'properties',
  maxzoom: 15,
  paint: {
    'heatmap-weight': [
      'interpolate',
      ['linear'],
      ['get', 'price_per_sqm'],
      0,
      0,
      5000,
      1,
    ],
    'heatmap-intensity': [
      'interpolate',
      ['linear'],
      ['zoom'],
      0,
      1,
      15,
      3,
    ],
    'heatmap-color': [
      'interpolate',
      ['linear'],
      ['heatmap-density'],
      0,
      'rgba(33,102,172,0)',
      0.2,
      'rgb(103,169,207)',
      0.4,
      'rgb(209,229,240)',
      0.6,
      'rgb(253,219,199)',
      0.8,
      'rgb(239,138,98)',
      1,
      'rgb(178,24,43)',
    ],
    'heatmap-radius': [
      'interpolate',
      ['linear'],
      ['zoom'],
      0,
      2,
      9,
      20,
    ],
  },
};

const mapStyles = [
  { value: 'streets-v12', label: 'Streets' },
  { value: 'outdoors-v12', label: 'Outdoors' },
  { value: 'satellite-streets-v12', label: 'Satellite' },
];

function MapView({ properties = [], isLoading }) {
  const { viewport, setViewport, setSelectedProperty, selectedProperty } = useMapContext();
  const [style, setStyle] = useState(mapStyles[0].value);
  const [showHeatmap, setShowHeatmap] = useState(false);

  const geoJson = useMemo(
    () => ({
      type: 'FeatureCollection',
      features: properties.map((property) => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [property.longitude, property.latitude],
        },
        properties: {
          id: property.id,
          title: property.title,
          price: Number(property.price),
          bedrooms: Number(property.bedrooms),
          bathrooms: Number(property.bathrooms),
          price_per_sqm:
            property.area_sqm && Number(property.area_sqm) > 0
              ? Number(property.price) / Number(property.area_sqm)
              : 0,
        },
      })),
    }),
    [properties],
  );

  const handleMapClick = (event) => {
    const feature = event.features?.[0];
    if (!feature) {
      setSelectedProperty(null);
      return;
    }

    const clusterId = feature.properties.cluster_id;
    const mapboxSource = event.target.getSource('properties');

    if (clusterId && mapboxSource) {
      mapboxSource.getClusterExpansionZoom(clusterId, (err, zoom) => {
        if (err) return;
        setViewport((current) => ({
          ...current,
          longitude: feature.geometry.coordinates[0],
          latitude: feature.geometry.coordinates[1],
          zoom,
          transitionDuration: 500,
        }));
      });
      return;
    }

    const property = properties.find(
      (item) => String(item.id) === String(feature.properties.id),
    );
    if (property) {
      setSelectedProperty(property);
    }
  };

  const closePopup = () => setSelectedProperty(null);

  return (
    <Box className="map-container">
      <Box className="map-style-toggle">
        <ToggleButtonGroup
          size="small"
          exclusive
          value={style}
          onChange={(_event, nextStyle) => nextStyle && setStyle(nextStyle)}
        >
          {mapStyles.map((item) => (
            <ToggleButton key={item.value} value={item.value}>
              {item.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <Button
          size="small"
          variant={showHeatmap ? 'contained' : 'outlined'}
          onClick={() => setShowHeatmap((value) => !value)}
        >
          Heatmap
        </Button>
      </Box>
      <Map
        mapboxAccessToken={getMapboxToken()}
        mapStyle={getMapStyle(style)}
        interactiveLayerIds={['clusters', 'unclustered-point']}
        onClick={handleMapClick}
        onMove={(event) => setViewport(event.viewState)}
        {...viewport}
      >
        <NavigationControl position="top-left" />
        <GeolocateControl position="top-left" />
        <ScaleControl position="bottom-left" />

        <Source
          id="properties"
          type="geojson"
          data={geoJson}
          cluster
          clusterMaxZoom={14}
          clusterRadius={50}
        >
          <Layer {...clusterLayer} />
          <Layer {...clusterCountLayer} />
          <Layer {...unclusteredPointLayer} />
          {showHeatmap && <Layer {...heatmapLayer} />}
        </Source>

        {selectedProperty && (
          <Popup
            latitude={selectedProperty.latitude}
            longitude={selectedProperty.longitude}
            closeButton={false}
            closeOnClick={false}
            onClose={closePopup}
            anchor="bottom"
          >
            <PropertyPreviewCard property={selectedProperty} onClose={closePopup} />
          </Popup>
        )}
      </Map>
      {isLoading && (
        <Paper elevation={1} className="map-loading-indicator">
          <Typography variant="body2">Loading properties...</Typography>
        </Paper>
      )}
    </Box>
  );
}

export default MapView;

