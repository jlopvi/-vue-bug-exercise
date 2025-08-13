# Listado de Usuarios — Vue 3 + Axios + DummyJSON

Aplicación mínima en **Vue 3** que muestra un listado de usuarios con búsqueda y paginación usando la API pública de **DummyJSON**.

⚠️ **Importante:** Este proyecto contiene **3 bugs intencionales** para fines didácticos.  
No se incluyen soluciones. El objetivo es que analices los componentes y los corrijas.

---

## 🚀 Requisitos

- **Node.js** `22.x` (requerido)
- **yarn** ≥ 1.22 o ≥ 4.x (dependiendo de tu instalación)
- Acceso a internet (la app consulta la API pública de DummyJSON)

> Si no tienes Node 22:
> ```bash
> nvm install 22
> nvm use 22
> ```
> Si no tienes yarn:
> ```bash
> corepack enable
> corepack prepare yarn@stable --activate
> ```

---

## 📦 Instalación y ejecución (con yarn)

```bash
# Instalar dependencias
yarn

# Ejecutar en modo desarrollo
yarn dev

# Abrir en el navegador
# (Por defecto: http://localhost:5173)
```

> También puedes usar `npm` o `pnpm` si lo prefieres, pero la guía asume **yarn**.

---

## 📂 Estructura del proyecto

```
.
├─ index.html
└─ src/
   ├─ main.js
   ├─ App.vue
   ├─ lib/
   │  └─ http.js        # Configuración de Axios
   └─ components/
      └─ UserList.vue   # Componente principal con búsqueda y paginación
```

---

## 🌐 API utilizada

**DummyJSON Users**  
- Listado: `GET https://dummyjson.com/users?limit=<n>&skip=<n>`  
- Búsqueda: `GET https://dummyjson.com/users/search?q=<texto>&limit=<n>&skip=<n>`  
- Respuesta típica:
```json
{
  "users": [/* ... */],
  "total": 100,
  "skip": 0,
  "limit": 10
}
```

---

## 🎯 Objetivo de la práctica

El proyecto tiene **3 bugs intencionales** en el flujo de datos y la reactividad.  
Tu misión:

1. **Detectarlos** revisando el código.
2. **Corregirlos** manteniendo la funcionalidad esperada:
   - Búsqueda reactiva.
   - Paginación consistente.
   - Indicadores de carga correctos.

No se entregan soluciones; es un ejercicio de depuración y análisis.

---

## 🔍 Pistas (sin spoilers)

- **Reactividad de props**: analiza cómo se pasan y manipulan entre componentes.
- **watchers**: qué observan y qué efectos generan.
- **Peticiones Axios**: considera qué pasa si hay cambios rápidos en los filtros.
- **Validaciones**: asegúrate de que los cálculos de paginación sean correctos.

---

## 📋 Criterios de éxito

- No hay bucles infinitos ni recargas constantes.
- Las peticiones no sobrescriben resultados más recientes.
- La paginación funciona correctamente sin valores `NaN` o `Infinity`.
- Cambiar filtros reactiva la búsqueda correctamente.

---

## 📄 Licencia

Proyecto de ejemplo para fines educativos. Uso libre en entornos de práctica.
