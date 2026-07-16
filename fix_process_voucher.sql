-- Script para arreglar process_voucher insertando datos maestros faltantes
-- Problema identificado: type_state_accounts_receivable está vacía

-- Insertar estados para accounts_receivable (sin ON CONFLICT)
INSERT INTO type_state_accounts_receivable (name, description) VALUES 
('PAGADO', 'Cuenta totalmente pagada'),
('PARCIALMENTE PAGADO', 'Cuenta con pago parcial'),
('PENDIENTE', 'Cuenta pendiente de pago'),
('VENCIDO', 'Cuenta vencida sin pagar');

-- Verificar que se insertaron correctamente
SELECT id, name, description FROM type_state_accounts_receivable ORDER BY id;

-- Probar la función process_voucher con un voucher existente
-- (Esto debería funcionar ahora que tenemos los estados)
SELECT process_voucher(12);