# KanbanFlow

Aplicación web de gestión de tareas estilo **Kanban**, inspirada en Trello/Jira, desarrollada con **React**, **TailwindCSS** y **Dnd Kit** para la funcionalidad de arrastrar y soltar.

Este proyecto fue realizado como parte de la **Tarea 4** del curso, con el objetivo de aplicar arquitectura de componentes, manejo avanzado de estado y diseño responsivo.

---

## 🎯 Objetivo

Diseñar y construir la interfaz de usuario completa de un gestor de tareas, manteniendo todos los datos de forma local en el navegador, sin backend.

---

## 📌 Características

- **Vista de Proyectos**
  - Crear, renombrar y eliminar proyectos.
  - Cada proyecto abre su tablero de trabajo.
- **Tablero Kanban**
  - Columnas dinámicas: agregar, renombrar y eliminar.
  - Tareas como tarjetas con título, descripción y asignados.
  - Edición de tareas mediante modal.
  - Arrastrar y soltar tareas entre columnas usando Dnd Kit.
- **Estado centralizado**
  - Manejado con `useReducer` y `Context API`.
  - Persistencia en `localStorage`.
- **Diseño responsivo**
  - Scroll horizontal para columnas en pantallas pequeñas.
  - Efectos hover y transiciones suaves.
  - Navbar con efecto glass y fondo con gradiente.

---

## 🛠 Tecnologías utilizadas

- **React** (Vite)
- **TailwindCSS**
- **Dnd Kit** (drag & drop)
- **Context API** + `useReducer` (estado global)
- **LocalStorage** (persistencia)

---

## 📂 Estructura del proyecto

```
src/
 ├── components/
 │    ├── Column.jsx
 │    ├── TaskCard.jsx
 │    ├── Modal.jsx
 │    └── Navbar.jsx
 ├── pages/
 │    ├── Home.jsx
 │    └── Board.jsx
 ├── store/
 │    └── ProjectContext.jsx
 ├── hooks/
 │    └── useProjects.js
 ├── App.jsx
 ├── main.jsx
 └── App.css
```

---

## 🚀 Instalación y uso

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/usuario/kanbanflow.git
   cd kanbanflow
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar en desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador:
   ```
   http://localhost:5173
   ```

---


## 👤 Autor

Desarrollado por Hesler — 2025  
