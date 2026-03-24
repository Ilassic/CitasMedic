-- Script SQL para inicializar la base de datos CitaMed
-- Ejecutar este script en MySQL Workbench después de que Spring Boot cree las tablas

USE citamed_db;

-- Insertar Admin por defecto
INSERT INTO admins (usuario, password, nombre) 
VALUES ('admin', 'admin123', 'Administrador CitaMed')
ON DUPLICATE KEY UPDATE usuario=usuario;

-- Insertar médicos de ejemplo
INSERT INTO medicos (nombres, apellidos, dni, correo, especialidad, password, horario_inicio, horario_fin)
VALUES 
('Carlos', 'García López', '12345678', 'carlos.garcia@citamed.com', 'Cardiología', 'medico123', '08:00', '16:00'),
('María', 'Rodríguez Pérez', '87654321', 'maria.rodriguez@citamed.com', 'Pediatría', 'medico123', '09:00', '17:00'),
('José', 'Martínez Silva', '11223344', 'jose.martinez@citamed.com', 'Dermatología', 'medico123', '08:00', '14:00'),
('Ana', 'López Torres', '44332211', 'ana.lopez@citamed.com', 'Ginecología', 'medico123', '10:00', '18:00'),
('Luis', 'Fernández Ruiz', '55667788', 'luis.fernandez@citamed.com', 'Traumatología', 'medico123', '07:00', '15:00')
ON DUPLICATE KEY UPDATE dni=dni;
