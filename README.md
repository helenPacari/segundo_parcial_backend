¡Claro! Te preparé un **README.md completo y básico** listo para copiar y usar, siguiendo todo lo que solicitaste:

````markdown
# Segundo Examen Parcial - Registro de Empleados

**Tecnologías de internet**  
**Estudiante:** Helen Pacari  
**Curso:** Tecnologías: NodeJS + Postgresql + Angular + GitHub  

## Objetivo
Registrar y listar empleados usando un backend con Node.js/Express y Postgresql, y un frontend con Angular.  

---

## Clonar repositorio

```bash
git clone https://github.com/helenPacari/segundo_parcial_backend.git
cd segundo_parcial_backend
````

---

## Backend - Node.js + Express + Sequelize

### Instalación de dependencias

```bash
npm install
```

### Configuración

1. Crear archivo `.env` con los datos de conexión a Postgresql:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=empleados_db
DB_PORT=5432
PORT=3000
```

### Migraciones y Seeders

Ejecutar migraciones:

```bash
npx sequelize-cli db:migrate
```

Ejecutar seeder para crear 16 empleados de ejemplo:

```bash
npm run seed
```

### Ejecutar servidor

```bash
npm run dev
```

El servidor correrá en `http://localhost:3000`

---

### Endpoints API REST

* **GET /api/empleados** → Lista todos los empleados
* **POST /api/empleados** → Crea un nuevo empleado (valida nombre, apellido, correo único y salario)

Ejemplo JSON para POST:

```json
{
  "nombre": "Ana",
  "apellido": "Gomez",
  "correo": "ana.gomez@example.com",
  "salario": 3500.50
}
```

---

## Frontend - Angular

### Instalación

```bash
cd frontend
npm install
```

### Ejecutar Angular

```bash
ng serve
```

Abrir en navegador: `http://localhost:4200`

### Funcionalidades

* Tabla que lista empleados desde el backend
* Modal con formulario para crear empleados
* Validaciones:

  * Campos requeridos: nombre, apellido, correo, salario
  * Correo único
  * Salario máximo: 10 (solo como ejemplo de validación frontend)

---

## GitHub - Commits realizados

1. `chore: crear proyecto en Node y Express y subir estructura inicial`
2. `feat(api): creamos migraciones de la tabla empleados`
3. `feat: crear modelo empleado`
4. `feat: crear seeder empleado con 16 ejemplos`
5. `feat: creamos comando para ejecutar seeders en package.json`
6. `feat(api): crear controlador y rutas GET/POST empleados`
7. `docs: agregar guía de ejecución del backend`
8. `feat(web): crear proyecto Angular y componente empleados`
9. `feat(web): crear servicio empleados y consumir API`
10. `feat(web): vista tabla + formulario insertar empleados`
11. `merge: integrar dev en master para versión final examen`

---

## Checklist del proyecto

* [x] Backend funcional con Node.js/Express
* [x] Postgresql configurado y migraciones ejecutadas
* [x] Seeder con 16 empleados
* [x] Endpoints GET y POST funcionales
* [x] Frontend Angular consumiendo la API
* [x] Formulario para agregar empleados con validaciones
* [x] Tabla para listar empleados
* [x] Commits realizados correctamente y merge a master

---

## Pruebas de funcionamiento

1. Formulario en Angular para crear empleados
2. Listado de empleados en Angular
3. API GET y POST probada en Postman
4. Estructura de commits en GitHub
5. Empleados registrados en Postgresql

---

## Autoevaluación

1. Cómo me fue en el examen: Me fue bien, logré completar todos los requerimientos.
2. Complicaciones: Inicialmente tuve problemas con la configuración de CORS y las validaciones de correo único.
3. Qué aprendí: Aprendí a integrar Node.js con Angular y a crear seeders con Sequelize.
4. Qué haría diferente: Organizaría mejor los commits y probaría la API antes de implementar el frontend.

---

**Autor:** Helen Pacari [helenpacari2506@gmail.com](mailto:helenpacari2506@gmail.com)

