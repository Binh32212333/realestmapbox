const SORT_OPTIONS = {
  newest: 'p.created_at DESC',
  oldest: 'p.created_at ASC',
  'price-low': 'p.price ASC',
  'price-high': 'p.price DESC',
  'distance-asc': 'distance ASC',
};

function buildPropertyFilters({
  priceMin,
  priceMax,
  bedrooms,
  bathrooms,
  types,
  districts,
  sort = 'newest',
  limit = 50,
  offset = 0,
  userLocation,
  search,
}) {
  const where = [];
  const params = [];

  if (priceMin) {
    params.push(priceMin);
    where.push(`p.price >= $${params.length}`);
  }

  if (priceMax) {
    params.push(priceMax);
    where.push(`p.price <= $${params.length}`);
  }

  if (bedrooms) {
    params.push(bedrooms);
    where.push(`p.bedrooms >= $${params.length}`);
  }

  if (bathrooms) {
    params.push(bathrooms);
    where.push(`p.bathrooms >= $${params.length}`);
  }

  if (types && types.length) {
    params.push(types);
    where.push(`p.type = ANY($${params.length})`);
  }

  if (districts && districts.length) {
    params.push(districts);
    where.push(`p.district = ANY($${params.length})`);
  }

  if (search) {
    params.push(`%${search}%`);
    where.push(`(
      p.title ILIKE $${params.length}
      OR p.address ILIKE $${params.length}
      OR p.description ILIKE $${params.length}
    )`);
  }

  let selectDistance = '';
  if (userLocation) {
    const { latitude, longitude } = userLocation;
    params.push(latitude, longitude);
    const latIndex = params.length - 1;
    const lonIndex = params.length;
    selectDistance = `, ST_Distance(p.location, ST_MakePoint($${lonIndex}, $${latIndex})::geography) AS distance`;
  }

  let orderClause = SORT_OPTIONS[sort] || SORT_OPTIONS.newest;
  if (orderClause.includes('distance') && !userLocation) {
    orderClause = SORT_OPTIONS.newest;
  }

  return {
    whereClause: where.length ? `WHERE ${where.join(' AND ')}` : '',
    params,
    selectDistance,
    orderClause,
    pagination: {
      limit: Math.min(limit, 100),
      offset,
    },
  };
}

module.exports = {
  buildPropertyFilters,
};

