// RETO 3: Construye el objeto 'ordenPedido'
const ordenPedido = {
  // TODO: 1. Define propiedades primitivas: id, fecha, estado
  id: "ORD-001",
  fecha: "2026-07-22",
  estado: "Pendiente",
  
  // TODO: 2. Define el sub-objeto 'cliente' con nombre y correo
  cliente: {
    nombre: "Nicol Mariño",
    correo: "nicolmarinoromero@gmail.com"
  },
  
  // TODO: 3. Define el arreglo 'items' con al menos 1 producto 
  // Cada item debe tener: { producto, cantidad, precioUnitario }
  items: [{
    producto: "Chocolatina jumbo",
    cantidad: 1,
    precioUnitario: 52000
  }]
};

console.log("Respuesta API JSON:", JSON.stringify(ordenPedido, null, 2));

