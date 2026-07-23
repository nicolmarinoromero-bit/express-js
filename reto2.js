// RETO 2: Declara la Arrow Function 'verificarLogs'
const verificarLogs = (logsArray, ipBuscada) => {
  // TODO: 1. Obtén el total de elementos con logsArray.length
  const totalLogs = logsArray.length;
  
  // TODO: 2. Verifica si ipBuscada está en logsArray usando .includes()
  const existe = logsArray.includes(ipBuscada);
  
  // TODO: 3. Retorna el objeto { totalLogs, existe }
  return {
    totalLogs,
    existe
  };
};

// Datos de prueba
const ipsServidor = ["192.168.1.1", "10.0.0.5", "172.16.0.1", "192.168.1.100"];
console.log("Resultado Auditoría:", verificarLogs(ipsServidor, "10.0.0.5"));
