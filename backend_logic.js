/**
 * PROGRAMA DE FORMACIÓN: Análisis y Desarrollo de Software (ADSO)
 * FICHA: 3171618 | GUÍA DE APRENDIZAJE N° 2
 * ENTREGABLE: backend_logic.js
 * APRENDIZ: Nicol Alejandra Mariño Romero 
 */

// 1. Colección Base (Mínimo 6 registros)
const registrosBase = [
  { id: 101, titulo: "Módulo Autenticación JWT", estado: "Completado", prioridad: "Alta" },
  { id: 102, titulo: "Conexión a Base de Datos PostgreSQL", estado: "Pendiente", prioridad: "Alta" },
  { id: 103, titulo: "Documentación de endpoints OpenAPI", estado: "En Proceso", prioridad: "Media" },
  { id: 104, titulo: "Implementación de middleware de autorización", estado: "Pendiente", prioridad: "Alta" },
  { id: 105, titulo: "Optimización de consultas SQL", estado: "En Proceso", prioridad: "Media" },
  { id: 106, titulo: "Pruebas unitarias del servicio de usuarios", estado: "Pendiente", prioridad: "Alta" },
  { id: 107, titulo: "Configuración de Docker Compose", estado: "Completado", prioridad: "Media" },
  { id: 108, titulo: "Integración con API de pagos", estado: "Pendiente", prioridad: "Alta" },
  { id: 109, titulo: "Refactorización del módulo de notificaciones", estado: "En Proceso", prioridad: "Baja" },
  { id: 110, titulo: "Despliegue en entorno de producción", estado: "Pendiente", prioridad: "Alta" }
  // TODO: Completa el arreglo con mínimo 6 elementos...
];

// 2. Funciones Flecha de Analítica Backend
// TODO: Implementa tus funciones con .filter(), .find() y .map()
const obtenerPendientes = (lista) => lista.filter(item => item.estado === "Pendiente");
const obtenerPorTitulo = (busqueda) => busqueda.find(busTitulo => busTitulo.titulo === "Documentación de endpoints OpenAPI");
const ObtenerMayusculas =(pm) => pm.map(mp => mp.prioridad);
const ResaltarPrioridad =(r) => r.filter(re => re.prioridad === "Alta").map(rm => rm.prioridad.toUpperCase());

// TODO 1. Filter: productos con stock > 0 Y categoria "Tecnología"
//const disponiblestecnologia = productos.filter(c => c.stock > 0 && c.categoria === "Tecnología");

// TODO 2. Find: producto con ID exacto 102
//const producto102 = productos.find(pi => pi.id === 102);

// TODO 3. Map: Nombres de todos los productos en MAYÚSCULAS (.toUpperCase())
//const nombresMayusculas = productos.map(m => m.nombre.toUpperCase());

// 3. Impresión en Consola
console.log("=== SISTEMA DE GESTIÓN BACKEND ===");
console.log("Pendientes:", JSON.stringify(obtenerPendientes(registrosBase), null, 2));

console.log("=== Busqueda por titulo===");
console.log ("Titulo:", obtenerPorTitulo(registrosBase));

console.log("=== Resaltar la prioridad ====");
console.log("Prioridad:", ObtenerMayusculas(registrosBase));
console.log("Prioridad especifica;", ResaltarPrioridad(registrosBase)); 