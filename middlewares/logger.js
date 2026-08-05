/**
 * ================================================================
 *  logger.js - Middlewares de auditoria (logging)
 *  Proporcionan trazabilidad de las peticiones HTTP.
 *  Se usa req.originalUrl para mantener la URL original.
 * ================================================================
 */

// Logger basico con timestamp
const loggerMiddleware = (req, res, next) => {
    const fecha = new Date().toISOString();
    console.log('[' + fecha + '] Metodo: ' + req.method + ' | URL: ' + req.originalUrl);
    next();
};

// Logger detallado que mide el tiempo de respuesta
const loggerDetallado = (req, res, next) => {
    const inicio = Date.now();

    res.on('finish', () => {
        const duracion = Date.now() - inicio;
        const timestamp = new Date().toISOString();
        const status = res.statusCode;
        console.log('[' + timestamp + '] ' + req.method + ' ' + req.originalUrl + ' | ' + status + ' | ' + duracion + 'ms');
    });

    next();
};

module.exports = {
    loggerMiddleware,
    loggerDetallado
};