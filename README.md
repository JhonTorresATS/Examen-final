## Examen Final - Gestión de Artistas y Álbumes
Aplicación full-stack con **Django (API REST + OAuth2)** y **React (Vite + Material UI)** para la gestión de catálogos musicales.

## Datos del estudiante
Jhon Adrian Chacon Torres 

## Descripción General

Este proyecto implementa una aplicación web completa para la gestión de **Artistas y Álbumes**, desarrollada como proyecto final del curso. La aplicación permite:

- Autenticación de usuarios mediante **OAuth 2.0**.
- CRUD completo de **Artistas** (nombre, género, país, biografía, imagen).
- CRUD completo de **Álbumes** (título, género, fecha de lanzamiento, imagen, artista asociado).
- Visualización en tarjetas uniformes con diseño en **negro y azul**.
- Página de inicio con los últimos artistas y álbumes agregados.

## Tecnologías Utilizadas

### Backend
- Django 6.0
- Django REST Framework (DRF)
- django-oauth-toolkit (OAuth 2.0)
- django-cors-headers
- SQLite (base de datos)
- Pillow (manejo de imágenes)

### Frontend
- React 19
- Vite (bundler)
- Material UI (@mui/material)
- Axios (peticiones HTTP)
- React Router DOM (navegación)

## Estructura del Proyecto

backend-musica/
├── api/ # App principal
│ ├── migrations/
│ ├── init.py
│ ├── admin.py # Configuración del admin
│ ├── apps.py
│ ├── models.py # Modelos Artist y Album
│ ├── serializers.py # Serializadores con picture_url y artist_name
│ ├── urls.py
│ └── views.py # ViewSets con OAuth2
├── config/ # Configuración del proyecto
│ ├── init.py
│ ├── asgi.py
│ ├── settings.py # Configuración de OAuth2, CORS, media
│ ├── urls.py # Rutas principales y media
│ └── wsgi.py
├── media/ # Imágenes subidas
│ ├── album_pictures/
│ └── artist_pictures/
├── static/ # Archivos estáticos (imágenes)
├── venv/ # Entorno virtual
├── db.sqlite3
├── manage.py
└── requirements.txt

frontend-musica/
├── node_modules/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── AlbumForm.css
│ │ ├── AlbumForm.jsx
│ │ ├── AlbumList.css
│ │ ├── AlbumList.jsx
│ │ ├── ArtistForm.css
│ │ ├── ArtistForm.jsx
│ │ ├── ArtistList.css
│ │ ├── ArtistList.jsx
│ │ ├── Home.css
│ │ ├── Home.jsx
│ │ ├── Login.css
│ │ ├── Login.jsx
│ │ └── Navbar.jsx
│ ├── contexts/
│ │ └── AuthContext.jsx # Contexto de autenticación
│ ├── services/
│ │ └── api.js # Configuración de Axios con interceptores
│ ├── App.css
│ ├── App.jsx # Rutas y configuración principal
│ ├── index.css
│ └── main.jsx
├── .env # Variables de entorno
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
<<<<<<< HEAD
└── vite.config.js

 README.md

=======
├── README.md
└── vite.config.js

>>>>>>> 0e85ac5acecb53ad7841f5845832d202765e3c4f
## Laboratorio 1: Autenticación OAuth 2.0

### Objetivo
Implementar un sistema de autenticación OAuth 2.0 con Django y React.

### Requisitos técnicos
- Autenticación OAuth con `django-oauth-toolkit`.
- Gestión de tokens en `localStorage`.
- Interceptores de Axios para agregar tokens a las peticiones.
- Rutas protegidas con React Router.
- Página de login y logout.

### Nuevas características
- Página de login (`/login`) con credenciales.
- Contexto de autenticación (`AuthContext.jsx`) para manejar el estado.
- Protección de rutas con componente `ProtectedRoute`.
- Cierre de sesión con eliminación del token.

## Laboratorio 2: CRUD de Artistas y Álbumes

### Objetivo
Implementar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para las entidades Artista y Álbum.

### Requisitos técnicos
- Modelos correctamente definidos con relación `ForeignKey`.
- Serializadores con campos adicionales (`picture_url`, `artist_name`).
- ViewSets con permisos `IsAuthenticated` y `TokenHasReadWriteScope`.
- Formularios con validación y manejo de imágenes.
- Tarjetas uniformes con CSS puro.

### Nuevas características
- Listado de artistas con género, país, biografía e imagen.
- Listado de álbumes con género, fecha, artista e imagen.
- Formularios para crear y editar (con subida de imágenes).
- Eliminación con confirmación.
- Estilos en CSS puro (sin `sx` en JSX).

## Laboratorio 3: Página de Inicio

### Objetivo
Crear una página de inicio que muestre los últimos artistas y álbumes agregados.

### Nuevas características
- Página `/` con los 4 registros más recientes.
- Tarjetas con diseño negro y azul.
- Enlaces a edición de cada registro.
- Navbar con enlaces a Inicio, Artistas, Álbumes.

## Instalación y Configuración

### Requisitos previos
- Python 3.12+
- Node.js 18+
- npm

### Backend
```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/backend-musica.git
cd backend-musica

# Crear y activar entorno virtual
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Migrar base de datos
python manage.py migrate

# Crear superusuario
python manage.py createsuperuser

# Crear aplicación OAuth en el admin
# 1. Ir a /admin/oauth2_provider/application/
# 2. Crear aplicación con:
#    - Client type: Confidential
#    - Authorization grant type: Resource owner password-based
#    - NO marcar "Hash client secret"
# 3. Copiar client_id y client_secret
# Ejecutar servidor
python manage.py runserver

## Frontend
# Clonar repositorio
git clone https://github.com/tu-usuario/frontend-musica.git
cd frontend-musica

# Instalar dependencias
npm install

# Configurar variables de entorno (.env)
VITE_CLIENT_ID=tu_client_id
VITE_CLIENT_SECRET=tu_client_secret

# Ejecutar servidor
npm run dev

## Variables de Entorno
DEBUG=True
SECRET_KEY=tu_secret_key

## Frontend (React)
VITE_CLIENT_ID=zLBNaOXb6jBwDd4MwXazYdTtwB9VlTPZlipYk
VITE_CLIENT_SECRET=vBUzE7bjln7nPdhclImNmPZ7DEcQFP5DXVaNl

## Endpoints de la API
## 🔗 Endpoints de la API

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/api/artists/` | Listar artistas | OAuth2 |
| POST | `/api/artists/` | Crear artista | OAuth2 (write) |
| PUT | `/api/artists/{id}/` | Actualizar artista | OAuth2 (write) |
| DELETE | `/api/artists/{id}/` | Eliminar artista | OAuth2 (write) |
| GET | `/api/albums/` | Listar álbumes | OAuth2 |
| POST | `/api/albums/` | Crear álbum | OAuth2 (write) |
| PUT | `/api/albums/{id}/` | Actualizar álbum | OAuth2 (write) |
| DELETE | `/api/albums/{id}/` | Eliminar álbum | OAuth2 (write) |
| POST | `/o/token/` | Obtener token | - |

## Ejemplo de Uso

Iniciar sesión con credenciales del superusuario.

Navegar a Artistas y crear uno nuevo.

Agregar un Álbum asociado a ese artista.

Editar o eliminar registros desde las tarjetas.

Cerrar sesión desde el navbar.

## Video de Exposición

<<<<<<< HEAD
(Aun en proceso)
=======
(Aun en proceso)
>>>>>>> 0e85ac5acecb53ad7841f5845832d202765e3c4f
