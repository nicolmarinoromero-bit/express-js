function calcularIVA(precioBase, porcentajeIVA = 19) {
  // TODO: 1. Calcula el valor del IVA
  const valorIVA = precioBase * (porcentajeIVA / 100);
  
  // TODO: 2. Calcula el precio total
  const precioTotal = precioBase + valorIVA;
  
  // TODO: 3. Retorna { precioBase, valorIVA, precioTotal }
  return {
    precioBase,
    valorIVA,
    precioTotal
  };
}

console.log(calcularIVA(1000));
 vbggg
