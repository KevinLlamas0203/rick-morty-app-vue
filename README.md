# Rick & Morty App (Vue)

Aplicación hecha con **Vue 3 + Vite** que consulta la [Rick and Morty API](https://rickandmortyapi.com/) y muestra los personajes en tarjetas con paginación.

Es la versión en Vue de [rick-morty-app](https://github.com/KevinLlamas0203/rick-morty-app) (React).

## Funcionalidades

- Botón para buscar personajes desde la API.
- Tarjetas con imagen, estado (Vivo / Muerto / Desconocido), especie, género, origen, ubicación y número de episodios.
- Paginación con selector de personajes por página (6, 12 o 24).
- Botón para volver al inicio.

## Estructura

```
src/
├── App.vue                    # Pantalla de inicio y llamada a la API
├── main.js                    # Punto de entrada
├── style.css                  # Estilos globales
├── img/rick-morty.png
└── components/
    ├── Characters.vue         # Lista de personajes + paginación
    ├── CharacterCard.vue      # Tarjeta de un personaje
    └── Pagination.vue         # Controles de paginación
```

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # compilar para producción
npm run preview  # ver la versión compilada
npm run lint     # revisar el código con ESLint
```
