# Futbot_Frontend

Aplicación web desarrollada con React, Vite y Tailwind CSS.

## Requisitos previos

- Node.js 20.19 o superior (también es compatible con Node.js 22.12 o superior).
- npm, incluido con la instalación de Node.js.
- El backend ejecutándose en `http://127.0.0.1:8000`.

El frontend utiliza el backend para autenticación, clubes, ligas y conexión WebSocket. Si el backend no está disponible, algunas funcionalidades no estarán disponibles.

## Instalación

Desde PowerShell:

```powershell
cd Frontend
npm ci
```

`npm ci` instala exactamente las dependencias registradas en `package-lock.json`. Si se eliminó `node_modules` o el proyecto se acaba de descargar, no es necesario ejecutar `npm install` previamente.

Para agregar o actualizar manualmente una dependencia:

```powershell
npm install
```

## Levantar el frontend en desarrollo

Con el backend ejecutándose:

```powershell
npm run dev
```

Abrir la URL que muestre Vite en la terminal, normalmente `http://localhost:5173`.

## Otros comandos

Ejecutados desde la carpeta `Frontend`:

```powershell
npm run dev       # Servidor de desarrollo
npm run build     # Compilar para producción
npm run preview   # Previsualizar la compilación
npm run lint      # Ejecutar el linter
npm run test      # Ejecutar las pruebas
```

Ejecutar una prueba específica:

```powershell
npx vitest run src/test/websocket.test.jsx
```

Ejecutar las pruebas con cobertura:

```powershell
npx vitest run --coverage
```

## Estructura principal

- `Frontend/src/`: código fuente de la aplicación.
- `Frontend/src/components/`: componentes reutilizables.
- `Frontend/src/pages/`: páginas de la aplicación.
- `Frontend/src/services/`: servicios, incluida la conexión WebSocket.
- `Frontend/src/test/`: pruebas automatizadas.
# ⚽ Futbot — Frontend (Juego Web de Gestión de Clubes de Fútbol)

![Estado](https://img.shields.io/badge/estado-refactorizaci%C3%B3n_activa-orange)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![WebSockets](https://img.shields.io/badge/Tiempo_real-WebSockets-333333)

> **Nota:** Este repositorio es un **fork personal y una refactorización en curso** del frontend de un proyecto universitario en equipo desarrollado originalmente para la materia *Ingeniería del Software* en **FAMAF (Universidad Nacional de Córdoba)**, donde también cumplí el rol de **Scrum Master / Product Owner**. Actualmente estoy mejorando de forma independiente la arquitectura de componentes, la separación de responsabilidades y la experiencia de usuario.

## 📖 Descripción general

Interfaz web de **Futbot**, una aplicación multijugador donde los usuarios gestionan sus propios clubes de fútbol, configuran tácticas de equipo, envían invitaciones a amistosos y siguen el desarrollo de partidos en vivo en tiempo real.

## ✨ Funcionalidades principales

* **Autenticación:** Vistas de registro, inicio de sesión y verificación de cuenta mediante correo electrónico (autenticación con JWT).
* **Partidos en vivo en tiempo real:** Panel de partidos en directo y actualización instantánea de marcadores consumiendo **WebSockets** (`/websocket/partidos-en-vivo` y `/websocket/partidos/{id_partido}`).
* **Gestión de clubes y tácticas:** Selectores de comportamiento táctico, invitaciones a partidos amistosos y mecánicas de desempate 1v1.
* **Arquitectura desacoplada:** Componentes modulares en React con Tailwind CSS, aislando la lógica de peticiones HTTP y manejo de WebSockets de los componentes puramente visuales.

## 🛠️ Stack tecnológico

* **Librería principal:** React
* **Estilos:** Tailwind CSS v4
* **Comunicación:** API REST (fetch/Axios) y WebSockets con JWT
* **Flujo de trabajo:** Git/GitHub, Jira (Scrum)

## 🚧 Hoja de ruta de refactorización

* [ ] Terminar de desacoplar las llamadas a la API restantes fuera de los componentes de presentación.
* [ ] Mejorar el manejo de estados de carga, errores de red y reconexión en WebSockets.
* [ ] Refinar el diseño responsivo de las tarjetas de partidos y vistas de gestión.
* [ ] Incorporar tests de componentes y flujos principales.
* [ ] Unificar y documentar variables de entorno para facilitar el despliegue local.

## 🚀 Cómo ejecutarlo localmente

### Requisitos previos
* [Node.js](https://nodejs.org/) (v18 o superior) y `npm`
* Instancia del backend de Futbot en ejecución *(o entorno de desarrollo mockeado)*

### Pasos
```bash
# 1. Clonar el repositorio
git clone [https://github.com/tu-usuario/futbot-frontend.git](https://github.com/tu-usuario/futbot-frontend.git)
cd futbot-frontend

# 2. Instalar dependencias
npm install

# 3. Configurar las variables de entorno
cp .env.example .env

# 4. Iniciar el servidor de desarrollo
npm run dev
