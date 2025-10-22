function guardarHistorial(cotizacion) {
  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(cotizacion);
  localStorage.setItem("historial", JSON.stringify(historial));
}

function obtenerHistorial() {
  return JSON.parse(localStorage.getItem("historial")) || [];
}

function limpiarHistorial() {
  localStorage.removeItem("historial");
}
