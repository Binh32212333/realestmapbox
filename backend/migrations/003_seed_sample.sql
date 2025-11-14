INSERT INTO agents (name, phone, email, agency)
VALUES
  ('Linh Tran', '+84-987-123-456', 'linh.tran@example.com', 'Saigon Realty'),
  ('Minh Nguyen', '+84-912-456-789', 'minh.nguyen@example.com', 'Skyline Homes'),
  ('Anh Le', '+84-934-987-654', 'anh.le@example.com', 'Golden Land')
ON CONFLICT DO NOTHING;

INSERT INTO properties (
  title,
  address,
  district,
  price,
  bedrooms,
  bathrooms,
  area_sqm,
  type,
  description,
  agent_id,
  location,
  image_url,
  amenities
)
VALUES
  (
    'Modern Condo in District 1',
    '123 Nguyen Hue, District 1, Ho Chi Minh City',
    'District 1',
    450000,
    2,
    2,
    85,
    'condo',
    'Modern condo with panoramic city views and full amenities.',
    1,
    ST_SetSRID(ST_MakePoint(106.703597, 10.775659), 4326)::geography,
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    '{"schools": 3, "hospitals": 2, "parks": 1, "transport": 4, "shops": 6, "food": 5}'
  ),
  (
    'Cozy Family Home in District 7',
    '45 Nguyen Van Linh, District 7, Ho Chi Minh City',
    'District 7',
    380000,
    3,
    3,
    150,
    'house',
    'Family home in a peaceful neighborhood near international schools.',
    2,
    ST_SetSRID(ST_MakePoint(106.721378, 10.729319), 4326)::geography,
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be',
    '{"schools": 5, "hospitals": 2, "parks": 3, "transport": 2, "shops": 4, "food": 4}'
  ),
  (
    'Luxury Apartment in Thu Duc',
    '88 Vo Nguyen Giap, Thu Duc City, Ho Chi Minh City',
    'Thu Duc',
    520000,
    3,
    2,
    110,
    'apartment',
    'High-rise apartment with river view and smart home features.',
    3,
    ST_SetSRID(ST_MakePoint(106.760725, 10.844123), 4326)::geography,
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
    '{"schools": 4, "hospitals": 2, "parks": 2, "transport": 3, "shops": 5, "food": 6}'
  )
ON CONFLICT DO NOTHING;

