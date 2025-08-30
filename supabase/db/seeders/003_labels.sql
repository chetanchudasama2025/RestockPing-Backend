-- Seed data for labels table
INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'HR', 'Human Resources', 'HR Dept,HumanRes,Personnel', TRUE 
FROM locations WHERE slug='ny_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'ENG', 'Engineering', 'Dev,Engineering Team,Software', TRUE 
FROM locations WHERE slug='london_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'DESIGN', 'Product Design', 'Design,UX,UI,Creative', TRUE 
FROM locations WHERE slug='sf_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'IT', 'Information Technology', 'IT Dept,Tech Support,Infrastructure', TRUE 
FROM locations WHERE slug='tokyo_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'MARKETING', 'Marketing & Sales', 'Marketing,Sales,Promotion', TRUE 
FROM locations WHERE slug='berlin_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'FINANCE', 'Finance & Accounting', 'Finance,Accounting,Payroll', TRUE 
FROM locations WHERE slug='sydney_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'LEGAL', 'Legal & Compliance', 'Legal,Compliance,Regulatory', TRUE 
FROM locations WHERE slug='ny_office';

INSERT INTO labels (location_id, code, name, synonyms, active) 
SELECT id, 'OPS', 'Operations', 'Operations,Logistics,Process', TRUE 
FROM locations WHERE slug='london_office';
