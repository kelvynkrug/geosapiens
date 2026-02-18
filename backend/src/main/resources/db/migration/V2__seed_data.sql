INSERT INTO assets (name, serial_number, acquisition_date, category, status, created_at, updated_at) VALUES
-- COMPUTER (4)
('Dell Inspiron', 'SN-DELL-001', '2025-03-15', 'COMPUTER', 'IN_USE', NOW(), NOW()),
('Lenovo ThinkCentre', 'SN-LNVO-002', '2025-06-20', 'COMPUTER', 'AVAILABLE', NOW(), NOW()),
('HP ProDesk', 'SN-HP-003', '2024-11-10', 'COMPUTER', 'MAINTENANCE', NOW(), NOW()),
('Dell Vostro 3710', 'SN-DELL-004', '2025-01-08', 'COMPUTER', 'IN_USE', NOW(), NOW()),

-- NOTEBOOK (4)
('MacBook Pro M4"', 'SN-APPL-005', '2025-02-14', 'NOTEBOOK', 'IN_USE', NOW(), NOW()),
('ThinkPad Carbon', 'SN-LNVO-006', '2025-09-01', 'NOTEBOOK', 'AVAILABLE', NOW(), NOW()),
('Dell Latitude', 'SN-DELL-007', '2024-07-22', 'NOTEBOOK', 'DISPOSED', NOW(), NOW()),
('HP EliteBook', 'SN-HP-008', '2025-05-30', 'NOTEBOOK', 'IN_USE', NOW(), NOW()),

-- MONITOR (4)
('LG UltraWide 34"', 'SN-LG-009', '2025-04-18', 'MONITOR', 'IN_USE', NOW(), NOW()),
('Samsung Odyssey"', 'SN-SMSN-010', '2025-08-25', 'MONITOR', 'AVAILABLE', NOW(), NOW()),
('Dell UltraSharp24"', 'SN-DELL-011', '2024-12-05', 'MONITOR', 'IN_STOCK', NOW(), NOW()),
('AOC 23.8"', 'SN-AOC-012', '2025-03-12', 'MONITOR', 'AVAILABLE', NOW(), NOW()),

-- PERIPHERAL (4)
('Logitech MX Keys', 'SN-LOGI-013', '2025-01-30', 'PERIPHERAL', 'IN_USE', NOW(), NOW()),
('Logitech MX Master', 'SN-LOGI-014', '2025-02-15', 'PERIPHERAL', 'IN_USE', NOW(), NOW()),
('Jabra Evolve', 'SN-JABR-015', '2025-06-10', 'PERIPHERAL', 'AVAILABLE', NOW(), NOW()),
('Webcam Logitech C920', 'SN-LOGI-016', '2024-05-20', 'PERIPHERAL', 'MAINTENANCE', NOW(), NOW()),

-- NETWORK (3)
('Cisco Catalyst', 'SN-CSCO-017', '2024-03-08', 'NETWORK', 'IN_USE', NOW(), NOW()),
('TP-Link Archer AX73', 'SN-TPLK-018', '2025-11-15', 'NETWORK', 'AVAILABLE', NOW(), NOW()),
('Ubiquiti UniFi AP', 'SN-UBNT-019', '2025-07-01', 'NETWORK', 'IN_STOCK', NOW(), NOW()),

-- SERVER (2)
('Dell PowerEdge', 'SN-DELL-020', '2024-01-20', 'SERVER', 'IN_USE', NOW(), NOW()),
('HP ProLiant', 'SN-HP-021', '2024-09-14', 'SERVER', 'MAINTENANCE', NOW(), NOW()),

-- PRINTER (2)
('HP LaserJet Pro', 'SN-HP-022', '2025-05-10', 'PRINTER', 'AVAILABLE', NOW(), NOW()),
('Brother MFC', 'SN-BRTH-023', '2025-04-22', 'PRINTER', 'IN_STOCK', NOW(), NOW()),

-- PHONE (2)
('iPhone 17 Pro Max', 'SN-APPL-024', '2025-11-30', 'PHONE', 'DISPOSED', NOW(), NOW()),
('Galaxy S25', 'SN-SAMS-025', '2025-12-05', 'PHONE', 'AVAILABLE', NOW(), NOW());
