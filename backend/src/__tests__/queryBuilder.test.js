const { buildPropertyFilters } = require('../utils/queryBuilder');

describe('buildPropertyFilters', () => {
  it('builds query with basic filters', () => {
    const result = buildPropertyFilters({
      priceMin: 100000,
      priceMax: 500000,
      bedrooms: 3,
      bathrooms: 2,
      types: ['house', 'condo'],
      districts: ['District 1'],
      sort: 'price-low',
      limit: 25,
      offset: 5,
      userLocation: { latitude: 10.78, longitude: 106.69 },
    });

    expect(result.whereClause).toContain('p.price >=');
    expect(result.whereClause).toContain('p.price <=');
    expect(result.whereClause).toContain('p.bedrooms >=');
    expect(result.whereClause).toContain('p.bathrooms >=');
    expect(result.whereClause).toContain('p.type = ANY');
    expect(result.whereClause).toContain('p.district = ANY');
    expect(result.selectDistance).toContain('ST_Distance');
    expect(result.orderClause).toBe('p.price ASC');
    expect(result.pagination.limit).toBe(25);
    expect(result.pagination.offset).toBe(5);
  });

  it('enforces maximum limit and default sort', () => {
    const result = buildPropertyFilters({
      limit: 500,
    });

    expect(result.pagination.limit).toBe(100);
    expect(result.orderClause).toBe('p.created_at DESC');
  });
});

