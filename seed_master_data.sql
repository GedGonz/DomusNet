-- Script para poblar datos maestros completos del sistema domusNet
-- Ejecutar después de resolver process_voucher

-- =====================================================
-- 1. PARÁMETROS FINANCIEROS (conceptos de pago)
-- =====================================================

-- Insertar parámetros adicionales para distribución automática
INSERT INTO parameter (concept, amount, date_record, state) VALUES 
('Administración', 150000.00, CURRENT_DATE, 'ACTIVE'),
('Seguridad', 80000.00, CURRENT_DATE, 'ACTIVE'),
('Limpieza común', 45000.00, CURRENT_DATE, 'ACTIVE'),
('Fondo de reserva', 25000.00, CURRENT_DATE, 'ACTIVE'),
('Mantenimiento ascensores', 35000.00, CURRENT_DATE, 'ACTIVE');

-- Verificar parámetros insertados
SELECT 'PARÁMETROS INSERTADOS:' as info;
SELECT id, concept, amount, state FROM parameter WHERE state = 'ACTIVE' ORDER BY amount DESC;

-- =====================================================
-- 2. TIPOS DE VIVIENDA CON DESCUENTOS
-- =====================================================

-- Insertar tipos adicionales de vivienda (discount máximo 9.9%)
INSERT INTO type_home (name, description, discount, state) VALUES 
('Dúplex', 'Vivienda de dos plantas conectadas', 7.5, 'ACTIVE'),
('Estudio', 'Apartamento pequeño de una habitación', 9.0, 'ACTIVE'),
('Penthouse', 'Apartamento de lujo en último piso', 0.0, 'ACTIVE'),
('Loft', 'Espacio abierto tipo industrial', 8.0, 'ACTIVE'),
('Townhouse', 'Casa adosada con jardín privado', 5.0, 'ACTIVE');

-- Verificar tipos de vivienda
SELECT 'TIPOS DE VIVIENDA:' as info;
SELECT id, name, description, discount, state FROM type_home WHERE state = 'ACTIVE' ORDER BY discount DESC;

-- =====================================================
-- 3. VERIFICAR ESTADOS ACCOUNTS_RECEIVABLE
-- =====================================================
SELECT 'ESTADOS ACCOUNTS_RECEIVABLE:' as info;
SELECT id, name, description FROM type_state_accounts_receivable ORDER BY id;

-- =====================================================
-- 4. RESUMEN FINAL DE DATOS MAESTROS
-- =====================================================
SELECT 'RESUMEN DATOS MAESTROS:' as info;
SELECT 
    (SELECT COUNT(*) FROM parameter WHERE state = 'ACTIVE') as parametros_activos,
    (SELECT COUNT(*) FROM type_home WHERE state = 'ACTIVE') as tipos_vivienda_activos,
    (SELECT COUNT(*) FROM type_state_accounts_receivable) as estados_cuentas,
    (SELECT COUNT(*) FROM residence) as residencias_total;