-- Seed data for optins table
INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+15550001111', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='ny_office' AND lb.code='HR';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+44770002222', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='london_office' AND lb.code='ENG';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+14155503333', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='sf_office' AND lb.code='DESIGN';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+81555504444', 'alerted' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='tokyo_office' AND lb.code='IT';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+49555505555', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='berlin_office' AND lb.code='MARKETING';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+61555506666', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='sydney_office' AND lb.code='FINANCE';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+15550007777', 'unsub' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='ny_office' AND lb.code='LEGAL';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+44770008888', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='london_office' AND lb.code='OPS';

-- Additional optins for different departments
INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+15550009999', 'active' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='ny_office' AND lb.code='ENG';

INSERT INTO optins (location_id, label_id, phone_e164, status) 
SELECT l.id, lb.id, '+44770001000', 'alerted' 
FROM locations l 
JOIN labels lb ON l.id = lb.location_id 
WHERE l.slug='london_office' AND lb.code='HR';
