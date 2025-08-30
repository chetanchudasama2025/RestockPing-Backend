-- Seed data for sends table
INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 1, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='owner' 
WHERE l.slug='ny_office' AND lb.code='HR';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 2, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='team' 
WHERE l.slug='london_office' AND lb.code='ENG';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 3, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='owner' 
WHERE l.slug='sf_office' AND lb.code='DESIGN';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 1, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='team' 
WHERE l.slug='tokyo_office' AND lb.code='IT';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 4, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='owner' 
WHERE l.slug='berlin_office' AND lb.code='MARKETING';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 2, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='team' 
WHERE l.slug='sydney_office' AND lb.code='FINANCE';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 1, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='owner' 
WHERE l.slug='ny_office' AND lb.code='LEGAL';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 3, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.role='team' 
WHERE l.slug='london_office' AND lb.code='OPS';

-- Additional sends for different users and combinations
INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 2, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.email='david.engineer@company.com' 
WHERE l.slug='london_office' AND lb.code='ENG';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 1, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.email='emma.designer@company.com' 
WHERE l.slug='sf_office' AND lb.code='DESIGN';

INSERT INTO sends (location_id, label_id, count_sent, sender_user_id) 
SELECT l.id, lb.id, 5, u.id 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
JOIN users u ON u.email='frank.analyst@company.com' 
WHERE l.slug='berlin_office' AND lb.code='MARKETING';
