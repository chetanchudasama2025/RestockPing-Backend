-- Seed data for requests table
INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for new employee onboarding materials', '', 'open' 
FROM locations WHERE slug='ny_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for new server setup and configuration', '', 'open' 
FROM locations WHERE slug='london_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for design system update and brand guidelines', '', 'mapped' 
FROM locations WHERE slug='sf_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for IT infrastructure upgrade and network security', '', 'open' 
FROM locations WHERE slug='tokyo_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for marketing campaign materials and social media assets', '', 'closed' 
FROM locations WHERE slug='berlin_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for financial reporting system access and training', '', 'open' 
FROM locations WHERE slug='sydney_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for legal document review and compliance check', '', 'mapped' 
FROM locations WHERE slug='ny_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for operations process documentation and workflow optimization', '', 'open' 
FROM locations WHERE slug='london_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for team building event planning and coordination', '', 'open' 
FROM locations WHERE slug='sf_office';

INSERT INTO requests (location_id, text, image_url, status) 
SELECT id, 'Request for customer support ticket system implementation', '', 'mapped' 
FROM locations WHERE slug='tokyo_office';
