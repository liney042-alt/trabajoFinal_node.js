# Proyecto Full Stack - Gestor de Tareas

Este proyecto es una aplicación **Full Stack** desarrollada con:

- **Backend:** Node.js + Express + Prisma + PostgreSQL
- **Frontend:** HTML, CSS y JavaScript
- **Base de datos:** PostgreSQL
- **Arquitectura:** API REST + Cliente Web

Permite realizar un **CRUD completo de tareas**:
- Crear tareas 
- Listar tareas 
- Eliminar tareas 


## Tecnologías Utilizadas

### Backend:
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- Cors
- Dotenv
- Nodemon

### Frontend:
- HTML5
- CSS
- JavaScript 


##  Estructura del Proyecto
- **/backend**
- prisma
- schema.prisma
- **src**
- controllers
- routes
- app.js
- server.js
- package.json
- **frontend**
- index.html
- styles.css
- app.js



## Instalación y Ejecución del Proyecto

###  1. Clonar el repositorio
- git clone <URL-del-repositorio>


###  2. Instalar dependencias del backend

- cd backend
- npm install


### 3. Configurar variables de entorno

- Crear un archivo `.env` dentro de la carpeta **/backend** con este contenido:
DATABASE_URL="file:./dev.db"


### 4. Ejecutar migraciones de Prisma

- npx prisma migrate dev --name init

###  5. Iniciar el servidor backend

- npm run dev

**El servidor se ejecutará en:**

http://localhost:3000



## Ejecutar el Frontend


Se puede abrir de dos formas:
- Con la extensión **Live Server**
- Directamente desde el navegador



## Endpoints de la API


| Método | Ruta            | Descripción          |
|--------|------------------|----------------------|
| GET    | /tareas          | Obtener tareas       |
| POST   | /tareas          | Crear tarea          |
| DELETE | /tareas/:id      | Eliminar tarea       |



##  Funcionalidades del Sistema

✅ Crear tareas  
✅ Listar tareas  
✅ Eliminar tareas  
✅ Conexión a base de datos con Prisma  
✅ API REST con Express  
✅ Consumo de API desde el frontend  
✅ Persistencia de datos  
✅ Arquitectura Backend + Frontend  


##  Descripción General

El sistema permite al usuario:
- Escribir una tarea desde el navegador.
- Enviar la tarea al servidor mediante Fetch.
- Guardarla en la base de datos usando Prisma.
- Listar todas las tareas existentes.
- Eliminar cualquier tarea con un solo clic.

Todo el flujo funciona en tiempo real entre **Frontend → Backend → Base de Datos → Frontend**.



## 👨‍💻 Autor

Proyecto desarrollado por:

**Liney Ricardo Medina**   
Año: 2025  




