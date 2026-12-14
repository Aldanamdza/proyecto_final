# API REST de Productos — Proyecto Final (TechLab)

API REST desarrollada con **Node.js**, **Express** (ESModules), **JWT (JSON Web Tokens)** y **Firebase Firestore** para la gestión del catálogo de productos de una tienda oficial. El proyecto está estructurado en una arquitectura escalable por capas (`routes`, `controllers`, `services`, `models`, `middlewares` y `config`).

---

## Tecnologías utilizadas

- **Node.js** (ESModules `"type": "module"`)
- **Express**
- **CORS** & **body-parser**
- **dotenv**
- **jsonwebtoken** (autenticación mediante Bearer Token)
- **Firebase / Cloud Firestore**

---

## Estructura del proyecto

```text
proyecto-final/
├── src/
│   ├── config/
│   │   └── firebase.js          # Configuración e inicialización de Firebase y Firestore
│   ├── controllers/
│   │   ├── auth.controller.js   # Lógica de respuesta HTTP para autenticación
│   │   └── products.controller.js # Lógica de respuesta HTTP y validaciones de productos
│   ├── middlewares/
│   │   ├── auth.middleware.js   # Verificación de Bearer Token (JWT)
│   │   └── error.middleware.js  # Manejo centralizado de errores HTTP
│   ├── models/
│   │   └── products.model.js    # Acceso a datos en la colección `products` de Firestore
│   ├── routes/
│   │   ├── auth.routes.js       # Definición de rutas de autenticación (/auth)
│   │   └── products.routes.js   # Definición de rutas de productos (/api/products)
│   └── services/
│       ├── auth.service.js      # Validación de credenciales y generación de JWT
│       └── products.service.js  # Capa de servicios conectada al modelo
├── .env                         # Variables de entorno (no versionado)
├── .env.example                 # Plantilla de variables de entorno
├── .gitignore
├── index.js                     # Punto de entrada del servidor
├── package.json
└── README.md
```

---

## Instalación y ejecución

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   Crear un archivo `.env` en la raíz del proyecto tomando como base `.env.example` (sin comas al final de cada línea):
   ```env
   PORT=3000
   NODE_ENV=development

   JWT_SECRET=tu_clave_secreta_jwt
   ADMIN_EMAIL=admin@ejemplo.com
   ADMIN_PASSWORD=tu_password

   FIREBASE_API_KEY=tu_firebase_api_key
   FIREBASE_AUTH_DOMAIN=tu_firebase_auth_domain
   FIREBASE_PROJECT_ID=tu_firebase_project_id
   FIREBASE_STORAGE_BUCKET=tu_firebase_storage_bucket
   FIREBASE_MESSAGING_SENDER_ID=tu_firebase_messaging_sender_id
   FIREBASE_APP_ID=tu_firebase_app_id
   ```

3. **Iniciar el servidor:**
   ```bash
   npm run start
   ```
   El servidor quedará escuchando en `http://localhost:3000`.

---

## Endpoints disponibles

### 1. Autenticación (`/auth`)

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Público | Valida credenciales y devuelve un token JWT. |

**Ejemplo de Body (`POST /auth/login`):**
```json
{
  "email": "user@gmail.com",
  "password": "Prueba123"
}
```

**Respuesta (`200 OK`):**
```json
{
  "message": "Autenticación exitosa",
  "token": "<JWT_TOKEN>"
}
```

---

### 2. Productos (`/api/products`)

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Público | Devuelve el listado completo de productos desde Firestore. |
| `GET` | `/api/products/:id` | Público | Devuelve el detalle de un producto por su ID. |
| `POST` | `/api/products/create` | Protegido (JWT) | Crea un nuevo producto en Firestore. |
| `DELETE` | `/api/products/:id` | Protegido (JWT) | Elimina un producto existente por su ID. |

**Autenticación en rutas protegidas:**
Incluir en los headers de la petición:
```text
Authorization: Bearer <JWT_TOKEN>
```

**Ejemplo de Body (`POST /api/products/create`):**
```json
{
  "titulo": "Pulsera",
  "descripcion": "Pulsera de perlas",
  "precio": 4560,
  "categoria": "Accesorio"
}
```

**Respuesta (`201 Created`):**
```json
{
  "message": "Producto creado correctamente",
  "product": {
    "id": "abc123FirestoreId",
    "titulo": "Pulsera",
    "descripcion": "Pulsera de perlas",
    "precio": 4560,
    "categoria": "Accesorio"
  }
}
```

---

## Manejo de códigos de estado HTTP

- **`200 OK` / `201 Created`**: Petición procesada o recurso creado correctamente.
- **`400 Bad Request`**: Faltan datos obligatorios o el formato/tipo de dato es inválido (por ejemplo, `precio <= 0` o campos vacíos).
- **`401 Unauthorized`**: Credenciales inválidas en login, token ausente o formato de header `Authorization` incorrecto.
- **`403 Forbidden`**: Token JWT inválido o expirado.
- **`404 Not Found`**: Ruta inexistente o producto no encontrado en Firestore.
- **`500 Internal Server Error`**: Error interno del servidor o falla en el servicio de datos externo.
