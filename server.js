// ================================================================
//  server.js - Punto de entrada de la aplicacion
//  Configura middlewares globales, rutas y manejo de errores
// ================================================================

const express = require('express');
const app = express();
const PORT = 3000;

// Importar middlewares desde la carpeta middlewares/
const { loggerMiddleware, loggerDetallado } = require('./middlewares/logger');
const { validarUsuario } = require('./middlewares/validaciones');

// Importar datos de productos desde el archivo JSON
const productosData = require('./data/productos.json');

// ================================================================
//  DATA (Base de datos en memoria para usuarios)
// ================================================================

let usuarios = [];      // Arreglo donde se almacenan los usuarios creados
let contadorId = 1;     // ID autoincremental

// ================================================================
//  MIDDLEWARES GLOBALES
// ================================================================

// Parsear JSON en el body de las peticiones
app.use(express.json());

// Middleware de logging (se ejecutan en todas las peticiones)
app.use(loggerMiddleware);
app.use(loggerDetallado);

// ================================================================
//  RUTAS
// ================================================================

// Ruta raiz (bienvenida)
app.get('/', (req, res) => {
    res.send(`
        <h1>Bienvenido a la API de Usuarios</h1>
        <ul>
            <li>GET /api/products - Ejemplo de productos</li>
            <li>GET /api/usuarios - Listar usuarios registrados</li>
            <li>POST /api/usuarios - Crear usuario (con validacion)</li>
        </ul>
    `);
});

// Ruta GET /api/products (ejemplo solicitado en la guia)
// Devuelve los productos desde el archivo JSON
app.get('/api/products', (req, res) => {
    res.json({
        mensaje: 'Listado de productos',
        productos: productosData
    });
});

// Ruta GET /api/usuarios - Listar todos los usuarios (data en memoria)
app.get('/api/usuarios', (req, res) => {
    res.json({
        mensaje: 'Listado de usuarios registrados',
        total: usuarios.length,
        usuarios: usuarios
    });
});

// Ruta POST /api/usuarios con middleware de validacion
app.post('/api/usuarios', validarUsuario, (req, res) => {
    const { nombre, correo, edad } = req.body;

    // Crear el nuevo usuario con ID autoincremental
    const nuevoUsuario = {
        id: contadorId++,
        nombre,
        correo,
        edad,
        fechaCreacion: new Date().toISOString()
    };

    // Guardar en la "base de datos" (arreglo en memoria)
    usuarios.push(nuevoUsuario);

    console.log('USUARIO CREADO Y GUARDADO:', nuevoUsuario.nombre, '(' + nuevoUsuario.correo + ')');

    // Responder con codigo 201 (Created)
    res.status(201).json({
        mensaje: 'Usuario registrado exitosamente',
        usuario: nuevoUsuario
    });
});

// ================================================================
//  MANEJO DE ERRORES
// ================================================================

// Ruta no encontrada (404)
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: 'La ruta ' + req.method + ' ' + req.url + ' no existe en el servidor'
    });
});

// Error interno del servidor (500)
app.use((err, req, res, next) => {
    console.error('ERROR DEL SERVIDOR:', err.stack);
    res.status(500).json({
        error: 'Error interno del servidor',
        mensaje: err.message || 'Ocurrio un error inesperado'
    });
});

// ================================================================
//  INICIO DEL SERVIDOR
// ================================================================

app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('  SERVIDOR EXPRESS - TALLER DE MIDDLEWARES');
    console.log('  Puerto:', PORT);
    console.log('  URL: http://localhost:' + PORT);
    console.log('='.repeat(60));
});