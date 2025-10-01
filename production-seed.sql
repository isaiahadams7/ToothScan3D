-- Production Database Seed Script
-- Password for all accounts: TestPass123!
-- Bcrypt hash: $2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W

-- Step 1: Insert Dentistries
INSERT INTO dentistries (id, name, address, phone, created_at) VALUES
('d1111111-1111-1111-1111-111111111111', 'Smile Dental Clinic', '123 Main Street, New York, NY 10001', '(555) 123-4567', NOW()),
('d2222222-2222-2222-2222-222222222222', 'Bright Smiles Dental', '456 Oak Avenue, Los Angeles, CA 90001', '(555) 234-5678', NOW()),
('d3333333-3333-3333-3333-333333333333', 'Perfect Teeth Associates', '789 Pine Road, Chicago, IL 60601', '(555) 345-6789', NOW());

-- Step 2: Insert Users (3 Dentists + 4 Patients)
INSERT INTO users (id, email, password, first_name, last_name, role, auth_provider, created_at, updated_at) VALUES
-- Dentists
('u1111111-1111-1111-1111-111111111111', 'dr.smith@smileclinic.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Sarah', 'Smith', 'dentist', 'local', NOW(), NOW()),
('u2222222-2222-2222-2222-222222222222', 'dr.johnson@brightsmiles.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Michael', 'Johnson', 'dentist', 'local', NOW(), NOW()),
('u3333333-3333-3333-3333-333333333333', 'dr.williams@perfectteeth.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Emily', 'Williams', 'dentist', 'local', NOW(), NOW()),
-- Patients
('u4444444-4444-4444-4444-444444444444', 'emma.wilson@email.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Emma', 'Wilson', 'patient', 'local', NOW(), NOW()),
('u5555555-5555-5555-5555-555555555555', 'james.brown@email.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'James', 'Brown', 'patient', 'local', NOW(), NOW()),
('u6666666-6666-6666-6666-666666666666', 'olivia.davis@email.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Olivia', 'Davis', 'patient', 'local', NOW(), NOW()),
('u7777777-7777-7777-7777-777777777777', 'liam.miller@email.com', '$2b$10$S1dSwY.wTJRnWhstDcUhyu1KdN8GFIASSxHs9nqVsHTaSDzldv31W', 'Liam', 'Miller', 'patient', 'local', NOW(), NOW());

-- Step 3: Insert Dentists
INSERT INTO dentists (id, user_id, dentistry_id, specialty, license_number, created_at) VALUES
('dt111111-1111-1111-1111-111111111111', 'u1111111-1111-1111-1111-111111111111', 'd1111111-1111-1111-1111-111111111111', 'General Dentistry', 'DDS-NY-12345', NOW()),
('dt222222-2222-2222-2222-222222222222', 'u2222222-2222-2222-2222-222222222222', 'd2222222-2222-2222-2222-222222222222', 'Orthodontics', 'DDS-CA-23456', NOW()),
('dt333333-3333-3333-3333-333333333333', 'u3333333-3333-3333-3333-333333333333', 'd3333333-3333-3333-3333-333333333333', 'Endodontics', 'DDS-IL-34567', NOW());

-- Step 4: Insert Patients
INSERT INTO patients (id, user_id, dentistry_id, dentist_id, date_of_birth, created_at) VALUES
('p1111111-1111-1111-1111-111111111111', 'u4444444-4444-4444-4444-444444444444', 'd1111111-1111-1111-1111-111111111111', 'dt111111-1111-1111-1111-111111111111', '1990-05-15', NOW()),
('p2222222-2222-2222-2222-222222222222', 'u5555555-5555-5555-5555-555555555555', 'd1111111-1111-1111-1111-111111111111', 'dt111111-1111-1111-1111-111111111111', '1985-08-22', NOW()),
('p3333333-3333-3333-3333-333333333333', 'u6666666-6666-6666-6666-666666666666', 'd2222222-2222-2222-2222-222222222222', 'dt222222-2222-2222-2222-222222222222', '1992-11-30', NOW()),
('p4444444-4444-4444-4444-444444444444', 'u7777777-7777-7777-7777-777777777777', 'd2222222-2222-2222-2222-222222222222', 'dt222222-2222-2222-2222-222222222222', '1988-03-07', NOW());

-- Step 5: Insert Reports
INSERT INTO reports (id, patient_id, dentist_id, title, diagnosis, findings, treatment, report_date, created_at) VALUES
('r1111111-1111-1111-1111-111111111111', 'p1111111-1111-1111-1111-111111111111', 'dt111111-1111-1111-1111-111111111111', 
  'Routine Dental Examination', 
  'Multiple dental cavities detected in upper molars requiring immediate attention',
  ARRAY['Cavity detected in tooth #14 (upper right first molar)', 'Cavity detected in tooth #15 (upper right second molar)', 'Mild gum inflammation in upper right quadrant', 'Plaque buildup on posterior teeth'],
  'Recommended treatment: Dental fillings for teeth #14 and #15, professional cleaning, improved oral hygiene routine',
  NOW() - INTERVAL '3 days',
  NOW()),

('r2222222-2222-2222-2222-222222222222', 'p2222222-2222-2222-2222-222222222222', 'dt111111-1111-1111-1111-111111111111',
  'Follow-up Examination',
  'Successful root canal healing, no complications observed',
  ARRAY['Previously treated tooth #19 (lower left second molar) shows excellent healing', 'Crown placement is stable and functional', 'No signs of infection or inflammation', 'Surrounding gum tissue is healthy'],
  'Continue regular oral hygiene. Schedule next checkup in 6 months',
  NOW() - INTERVAL '7 days',
  NOW()),

('r3333333-3333-3333-3333-333333333333', 'p3333333-3333-3333-3333-333333333333', 'dt222222-2222-2222-2222-222222222222',
  'Orthodontic Consultation',
  'Mild malocclusion and crowding in lower anterior region',
  ARRAY['Lower incisors show moderate crowding', 'Slight overbite present (Class II malocclusion)', 'Upper arch is well-aligned', 'No significant TMJ issues detected'],
  'Recommended: Clear aligner treatment (12-18 month duration) to correct crowding and improve bite alignment',
  NOW() - INTERVAL '2 days',
  NOW()),

('r4444444-4444-4444-4444-444444444444', 'p4444444-4444-4444-4444-444444444444', 'dt222222-2222-2222-2222-222222222222',
  'Comprehensive Dental Assessment',
  'Early-stage periodontal disease requiring intervention',
  ARRAY['Generalized gum recession in lower anterior region', 'Pocket depths of 4-5mm detected in multiple areas', 'Moderate calculus buildup subgingivally', 'Early bone loss visible on radiographs'],
  'Treatment plan: Deep cleaning (scaling and root planing), antibiotic therapy, periodontal maintenance every 3 months',
  NOW() - INTERVAL '5 days',
  NOW());

-- Step 6: Insert Sample Images (using placeholder URLs)
INSERT INTO images (id, patient_id, dentist_id, file_name, file_url, file_type, image_type, caption, uploaded_at) VALUES
('i1111111-1111-1111-1111-111111111111', 'p1111111-1111-1111-1111-111111111111', 'dt111111-1111-1111-1111-111111111111',
  'upper-molar-cavity-xray.jpg', 
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
  'image/jpeg', 'xray', 'X-ray showing cavity in upper right molar', NOW() - INTERVAL '3 days'),

('i2222222-2222-2222-2222-222222222222', 'p1111111-1111-1111-1111-111111111111', 'dt111111-1111-1111-1111-111111111111',
  'dental-photo-upper-arch.jpg',
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
  'image/jpeg', 'photo', 'Clinical photo of upper dental arch', NOW() - INTERVAL '3 days'),

('i3333333-3333-3333-3333-333333333333', 'p2222222-2222-2222-2222-222222222222', 'dt111111-1111-1111-1111-111111111111',
  'root-canal-followup-xray.jpg',
  'https://images.unsplash.com/photo-1609840114035-3c981960afdd?w=800',
  'image/jpeg', 'xray', 'Post-treatment X-ray of root canal tooth #19', NOW() - INTERVAL '7 days'),

('i4444444-4444-4444-4444-444444444444', 'p3333333-3333-3333-3333-333333333333', 'dt222222-2222-2222-2222-222222222222',
  'orthodontic-assessment-photo.jpg',
  'https://images.unsplash.com/photo-1629909615957-be38bd5b82f4?w=800',
  'image/jpeg', 'photo', 'Frontal view showing lower crowding', NOW() - INTERVAL '2 days'),

('i5555555-5555-5555-5555-555555555555', 'p4444444-4444-4444-4444-444444444444', 'dt222222-2222-2222-2222-222222222222',
  'periodontal-xray-lower.jpg',
  'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800',
  'image/jpeg', 'xray', 'Periapical X-ray showing bone loss in lower anterior', NOW() - INTERVAL '5 days');

-- Verification queries (optional - run these to confirm data was inserted)
-- SELECT COUNT(*) as dentistry_count FROM dentistries;
-- SELECT COUNT(*) as user_count FROM users;
-- SELECT COUNT(*) as dentist_count FROM dentists;
-- SELECT COUNT(*) as patient_count FROM patients;
-- SELECT COUNT(*) as report_count FROM reports;
-- SELECT COUNT(*) as image_count FROM images;
