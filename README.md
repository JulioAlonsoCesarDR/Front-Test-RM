# Rick and Morty - Module Federation

## 📖 Descripción General

Este proyecto implementa una aplicación de Rick and Morty utilizando **Module Federation** de Webpack, permitiendo que múltiples aplicaciones React se ejecuten como micro-frontends independientes pero integrados.

La aplicación consta de:
- **Shell (Host)**: Aplicación principal que enruta y carga los micro-frontends
- **Characters**: Listado de personajes con búsqueda por nombre
- **Character Detail**: Vista de detalles de un personaje individual

---

## 🔧 Requisitos Previos

- **Node.js** v16 o superior
- **npm** o **pnpm** (gestor de paquetes)
- **Docker Desktop** (opcional, para ejecutar con Docker)

Verifica que tengas Node.js instalado:
```bash
node --version
npm --version
```

---

## 📦 Instalación

### Opción 1: Instalación Local

Clona el repositorio:
```bash
git clone
cd test_MF-master
```

Instala las dependencias en cada módulo:
```bash
# Instalar dependencias en mf-shell
cd mf-shell
npm install

# Instalar dependencias en mf-characters
cd ../mf-characters
npm install

# Instalar dependencias en mf-character-detail
cd ../mf-character-detail
npm install
```

## 🚀 Uso

### Desarrollo Local

Ejecuta cada micro-frontend en una terminal separada:

```bash
# Terminal 1 - Shell (Host)
cd mf-shell
npm run dev
# Accede en: http://localhost:5173

# Terminal 2 - Characters
cd mf-characters
npm run dev
# Accede en: http://localhost:5174

# Terminal 3 - Character Detail
cd mf-character-detail
npm run dev
# Accede en: http://localhost:5175
```
### Docker Compose

Asegúrate de que **Docker Desktop** esté corriendo en tu máquina.

Levanta toda la aplicación con Docker Compose:
```bash
docker-compose up --build
```

Accede a los servicios:
- **Shell (Host)**: http://localhost:3000
- **Characters**: http://localhost:3001
- **Character Detail**: http://localhost:3002

Para detener los servicios:
```bash
docker-compose down
```

Para limpiar imágenes y volúmenes:
```bash
docker-compose down -v
```

---

### Module Federation

Esta arquitectura utiliza **Module Federation** para permitir que cada aplicación sea:
- **Independiente**: Se puede desarrollar, compilar y desplegar por separado
- **Compartible**: Comparte dependencias comunes (React, React-DOM, etc.)
- **Integrada**: Se cargan dinámicamente en el host (Shell)
