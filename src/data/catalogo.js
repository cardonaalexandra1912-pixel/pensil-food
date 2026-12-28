import { CookingPot, Croissant, CupSoda, Droplets, Egg, Moon, Salad, Soup, Utensils, UtensilsCrossed } from 'lucide-react'

// ============================================================================
// CATÁLOGO: CATEGORÍAS, DIFICULTADES Y FORMA DE UNA RECETA
// ----------------------------------------------------------------------------
// Las recetas ya no viven aquí: están en Supabase (tabla public.recetas). El
// catálogo inicial que antes estaba escrito a mano en este archivo se cargó
// con supabase/migrations/20261101000002_recetas_iniciales.sql.
//
// Cada ingrediente es { cantidadBase, unidad, nombre }: cantidadBase y unidad
// se usan para escalar la cantidad según las porciones elegidas en el detalle
// de la receta (ver src/utils/ingredientes.js). Cuando un ingrediente no tiene
// una cantidad medible (ej. "Sal al gusto"), cantidadBase es null y se muestra
// tal cual, sin escalar.
// ============================================================================

// Lista de categorías disponibles. Se usa en los menús desplegables (selects)
// de toda la app, así que si agregas una categoría nueva, solo tienes que
// añadirla aquí y agregar recetas con ese mismo nombre en `categoria`.
export const CATEGORIAS = [
  'Desayunos',
  'Almuerzos',
  'Cenas',
  'Sopas y Cremas',
  'Huevos',
  'Ensaladas',
  'Comidas Caseras',
  'Jugos y Bebidas',
  'Salsas',
]

// Niveles de dificultad posibles para una receta.
export const DIFICULTADES = ['Fácil', 'Media', 'Difícil']

// Ícono de trazo por categoría (lucide, 1.8px como los íconos de Pensil.Devs).
// Se usa en los mosaicos de categoría y como respaldo cuando una receta
// todavía no tiene foto.
export const ICONOS_CATEGORIA = {
  Desayunos: Croissant,
  Almuerzos: Utensils,
  Cenas: Moon,
  'Sopas y Cremas': Soup,
  Huevos: Egg,
  Ensaladas: Salad,
  'Comidas Caseras': CookingPot,
  'Jugos y Bebidas': CupSoda,
  Salsas: Droplets,
}

export function iconoDeCategoria(categoria) {
  return ICONOS_CATEGORIA[categoria] || UtensilsCrossed
}

// Momentos del día que se planean en el menú semanal.
export const MOMENTOS = [
  { clave: 'desayuno', etiqueta: 'Desayuno' },
  { clave: 'almuerzo', etiqueta: 'Almuerzo' },
  { clave: 'cena', etiqueta: 'Cena' },
]

// Las imágenes del catálogo se guardan como ruta relativa a public/
// ("imagenes/recetas/1.jpg"); las recetas nuevas pueden traer una URL completa.
function resolverImagen(ruta) {
  if (!ruta) return null
  if (/^https?:\/\//i.test(ruta)) return ruta
  return `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`
}

// ¿La receta está en esta categoría? Cuenta la principal (la del ícono y la
// etiqueta) y las adicionales: unos pericos son Desayunos y también Huevos.
export function tieneCategoria(receta, categoria) {
  return receta?.categoria === categoria || (receta?.categoriasExtra ?? []).includes(categoria)
}

// Todas las categorías de una receta, la principal primero.
export function categoriasDe(receta) {
  return [receta.categoria, ...(receta.categoriasExtra ?? []).filter((c) => c !== receta.categoria)]
}

// Convierte una fila de public.recetas a la forma que usa toda la app.
export function recetaDesdeDb(fila) {
  return {
    id: fila.id,
    nombre: fila.nombre,
    categoria: fila.categoria,
    categoriasExtra: fila.categorias_extra || [],
    imagen: resolverImagen(fila.imagen),
    imagenOriginal: fila.imagen || '',
    descripcion: fila.descripcion,
    tiempoPreparacion: fila.tiempo_preparacion,
    porciones: fila.porciones,
    dificultad: fila.dificultad,
    ingredientes: fila.ingredientes || [],
    pasos: fila.pasos || [],
    familiaId: fila.familia_id,
    creadaPor: fila.creada_por,
  }
}

// Convierte los campos del formulario de receta a una fila de public.recetas.
export function recetaHaciaDb(receta) {
  return {
    nombre: receta.nombre.trim(),
    categoria: receta.categoria,
    imagen: receta.imagen?.trim() || null,
    descripcion: receta.descripcion.trim(),
    tiempo_preparacion: Number(receta.tiempoPreparacion) || 0,
    porciones: Number(receta.porciones) || 1,
    dificultad: receta.dificultad,
    ingredientes: receta.ingredientes,
    pasos: receta.pasos,
  }
}
