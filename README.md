# CitaMed - Sistema de Gestión de Citas Médicas

Sistema completo de gestión de citas médicas desarrollado con React (Frontend) y Spring Boot (Backend).

## 🚀 Características

### Pacientes
- Registro de nuevos pacientes
- Login al sistema
- Programar citas médicas (seleccionar especialidad, médico, fecha y hora)
- Ver citas programadas
- Reprogramar citas
- Cancelar citas

### Médicos
- Login al sistema
- Ver todas sus citas programadas
- Cambiar estado de citas (Pendiente → Completado)

### Administrador
- Login con credenciales predefinidas (usuario: admin, password: admin123)
- Gestión de pacientes (ver, editar, eliminar)
- Gestión de médicos (crear, editar, eliminar, asignar horarios)

## 📋 Requisitos Previos

- Java JDK 17 o superior
- Maven
- Node.js 14 o superior
- MySQL 8.0 o superior
- MySQL Workbench (opcional, recomendado)

## 🔧 Instalación y Configuración

### 1. Configurar Base de Datos

1. Abrir MySQL Workbench
2. Crear una nueva conexión a localhost (puerto 3306)
3. Usuario: `root`, Password: `root` (o modificar en `application.properties`)
4. La base de datos `citamed_db` se creará automáticamente

### 2. Backend (Spring Boot)

```bash
cd citamed-backend

# Compilar el proyecto
mvn clean install

# Ejecutar la aplicación
mvn spring-boot:run
```

El backend estará disponible en: `http://localhost:8080`

### 3. Datos Iniciales (Opcional pero Recomendado)

Una vez que el backend esté corriendo y haya creado las tablas:

1. Abrir MySQL Workbench
2. Conectarse a la base de datos `citamed_db`
3. Ejecutar el script `init-data.sql` que se encuentra en la carpeta `citamed-backend`

Este script creará:
- Usuario admin predeterminado
- 5 médicos de ejemplo de diferentes especialidades

### 4. Frontend (React)

En una nueva terminal:

```bash
cd citamed-frontend

# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start
```

El frontend estará disponible en: `http://localhost:3000`

## 👥 Usuarios de Prueba

### Administrador
- Usuario: `admin`
- Password: `admin123`

### Médicos (después de ejecutar init-data.sql)
- Correo: `carlos.garcia@citamed.com` - Password: `medico123` - Especialidad: Cardiología
- Correo: `maria.rodriguez@citamed.com` - Password: `medico123` - Especialidad: Pediatría
- Correo: `jose.martinez@citamed.com` - Password: `medico123` - Especialidad: Dermatología
- Correo: `ana.lopez@citamed.com` - Password: `medico123` - Especialidad: Ginecología
- Correo: `luis.fernandez@citamed.com` - Password: `medico123` - Especialidad: Traumatología

### Pacientes
Los pacientes deben registrarse desde la interfaz de registro.

## 🎯 Flujo de Uso

### Registrar un Paciente
1. Ir a `http://localhost:3000`
2. Click en "Regístrate aquí"
3. Completar el formulario de registro
4. Click en "Registrarse"

### Programar una Cita como Paciente
1. Login como paciente
2. Click en "Nueva Cita"
3. Seleccionar especialidad
4. Seleccionar médico
5. Seleccionar fecha y hora
6. Confirmar la cita

### Ver Citas como Médico
1. Login como médico
2. Ver todas las citas programadas
3. Marcar citas como completadas

### Gestionar Sistema como Admin
1. Login como admin
2. Gestionar pacientes (editar/eliminar)
3. Gestionar médicos (crear/editar/eliminar)
4. Asignar horarios a médicos

## 🛠️ Tecnologías Utilizadas

### Backend
- Spring Boot 3.1.5
- Spring Data JPA
- MySQL
- Maven
- Lombok

### Frontend
- React 18
- React Router DOM
- Axios
- CSS3

## 📝 Estructura del Proyecto

```
citamed-project/
├── citamed-backend/
│   ├── src/main/java/com/citamed/
│   │   ├── model/          # Entidades JPA
│   │   ├── repository/     # Repositorios
│   │   ├── service/        # Servicios
│   │   ├── controller/     # Controladores REST
│   │   └── config/         # Configuraciones
│   ├── pom.xml
│   └── init-data.sql       # Datos iniciales
│
└── citamed-frontend/
    ├── src/
    │   ├── components/     # Componentes React
    │   │   ├── Paciente/
    │   │   ├── Medico/
    │   │   └── Admin/
    │   ├── services/       # Servicios API
    │   └── App.js
    └── package.json
```

## 🐛 Solución de Problemas

### Error de conexión a MySQL
- Verificar que MySQL esté corriendo
- Verificar usuario y contraseña en `application.properties`
- Verificar puerto 3306

### Error CORS
- Verificar que el frontend esté en `http://localhost:3000`
- Verificar configuración CORS en el backend

### Tablas no se crean
- Verificar que `spring.jpa.hibernate.ddl-auto=update` esté en `application.properties`
- Verificar logs del backend para errores

## 📧 Contacto

Desarrollado como proyecto académico para la Universidad Tecnológica del Perú (UTP).

---
**Nota:** Las contraseñas están sin encriptar para facilitar las pruebas y desarrollo.
