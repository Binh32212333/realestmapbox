-- Add property_images table for multiple images per property
CREATE TABLE IF NOT EXISTS property_images (
  id SERIAL PRIMARY KEY,
  property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  image_order INTEGER DEFAULT 0,
  caption VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_property_images_property_id ON property_images(property_id);
CREATE INDEX IF NOT EXISTS idx_property_images_order ON property_images(property_id, image_order);

-- Migrate existing image_url to property_images table
INSERT INTO property_images (property_id, image_url, image_order)
SELECT id, image_url, 0
FROM properties
WHERE image_url IS NOT NULL AND image_url != '';

