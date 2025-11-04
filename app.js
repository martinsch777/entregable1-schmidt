/* ===========================
   Simulador básico: Promedio de notas
   - Variables/constantes/array
   - 3 funciones mínimas (Entrada → Proceso → Salida)
   - Ciclo + condicional
   - Console + prompt/confirm/alert
   =========================== */

// ----- Constantes y variables -----
const NOTA_MIN = 0;
const NOTA_MAX = 10;
const CORTE_APROBACION = 6; // Aprobado si promedio >= 6
let notas = [];             // Array para almacenar las notas

// ----- Funciones -----
// (1) ENTRADA: pedir notas hasta que el usuario cancele
function pedirNotas() {
  notas = []; // reset
  alert(
    "Vas a ingresar notas del 0 al 10.\n" +
    "Cuando quieras terminar, presioná Cancelar."
  );

  while (true) {
    const input = prompt("Ingresá una nota (0 a 10). Cancelar para finalizar:");
    if (input === null) break; // Cancelar → salir

    const valor = Number(input.replace(",", "."));
    if (!Number.isFinite(valor) || valor < NOTA_MIN || valor > NOTA_MAX) {
      alert("Valor inválido. Ingresá un número entre 0 y 10.");
      continue;
    }

    notas.push(valor);
  }

  if (notas.length === 0) {
    alert("No ingresaste notas. Fin.");
    console.warn("No se cargaron notas.");
    return false;
  }

  console.info("Notas cargadas:", notas);
  return true;
}

// (2) PROCESO: calcular promedio
function calcularPromedio(numeros) {
  let suma = 0;
  for (const n of numeros) {
    suma += n;
  }
  const promedio = suma / numeros.length;
  return Number.isFinite(promedio) ? promedio : 0;
}

// (3) SALIDA: mostrar resultado (consola + alert)
function mostrarResultado(promedio) {
  const estado = promedio >= CORTE_APROBACION ? "APROBADO/A" : "DESAPROBADO/A";

  console.group("📊 Resultado");
  console.log("Notas:", notas);
  console.log("Cantidad:", notas.length);
  console.log("Promedio:", promedio.toFixed(2));
  console.log("Estado:", estado);
  console.groupEnd();

  alert(
    "Resultado del simulador:\n" +
    `- Cantidad de notas: ${notas.length}\n` +
    `- Promedio: ${promedio.toFixed(2)}\n` +
    `- Estado: ${estado}`
  );
}

// Orquestador
function iniciarSimulador() {
  const ok = pedirNotas();              // Entrada
  if (!ok) return;
  const prom = calcularPromedio(notas); // Proceso
  mostrarResultado(prom);               // Salida

  if (confirm("¿Querés hacer otra simulación?")) {
    iniciarSimulador();
  } else {
    console.log("Fin del simulador. ¡Gracias!");
  }
}

// Invocación inicial opcional
if (confirm("¿Deseás iniciar el simulador ahora?")) {
  iniciarSimulador();
}

/* ===========================
   Notas de evaluación:
   - Array: notas[]
   - Funciones mínimas: pedirNotas (Entrada), calcularPromedio (Proceso), mostrarResultado (Salida)
   - Ciclo: while para pedir datos, for...of para sumar
   - Condicional: validaciones y aprobación
   - Uso de console + prompt/confirm/alert
   =========================== */