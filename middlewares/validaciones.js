/**
 * ================================================================
 *  validaciones.js - Middleware de validacion para usuarios
 *  Verifica: nombre (string no vacio), correo (formato email), edad (entero >= 18)
 *  Campos obligatorios: todos (nombre, correo, edad)
 * ================================================================
 */

const validarUsuario = (req, res, next) => {
    const { nombre, correo, edad } = req.body;
    const errores = [];

    // ---- Validacion de nombre (obligatorio) ----
    if (!nombre) {
        errores.push('El campo "nombre" es obligatorio');
    } else if (typeof nombre !== 'string') {
        errores.push('El campo "nombre" debe ser un texto');
    } else if (nombre.trim() === '') {
        errores.push('El campo "nombre" no puede estar vacio');
    }

    // ---- Validacion de correo (obligatorio y formato) ----
    if (!correo) {
        errores.push('El campo "correo" es obligatorio');
    } else if (typeof correo !== 'string') {
        errores.push('El campo "correo" debe ser un texto');
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            errores.push('El campo "correo" debe tener un formato valido de email');
        }
    }

    // ---- Validacion de edad (obligatoria, entero >= 18) ----
    if (edad === undefined || edad === null) {
        errores.push('El campo "edad" es obligatorio');
    } else if (typeof edad !== 'number') {
        errores.push('El campo "edad" debe ser un numero');
    } else if (!Number.isInteger(edad)) {
        errores.push('El campo "edad" debe ser un numero entero');
    } else if (edad < 18) {
        errores.push('El campo "edad" debe ser mayor o igual a 18 años');
    }

    // ---- Si hay errores, responder con 400 Bad Request ----
    if (errores.length > 0) {
        console.log('VALIDACION FALLIDA:', errores.join(' | '));
        return res.status(400).json({
            error: 'Datos de usuario invalidos',
            detalles: errores,
            campos_recibidos: req.body
        });
    }

    // ---- Sanitizar datos (limpiar) ----
    req.body.nombre = req.body.nombre.trim();
    req.body.correo = req.body.correo.toLowerCase().trim();

    console.log('VALIDACION EXITOSA para usuario:', req.body.nombre);
    next(); // Pasa al controlador
};

module.exports = {
    validarUsuario
};