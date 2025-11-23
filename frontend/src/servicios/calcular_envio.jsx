import codigos from "../componentes/cotizaciones_andreani.json";

async function calcular_envio(cp) {
  return new Promise((resolve, reject) => {
    if (codigos[cp]) {
      resolve({ precio: codigos[cp] });
    } else {
      reject(new Error("Código postal no encontrado"));
    }
  });
}

export default calcular_envio;
