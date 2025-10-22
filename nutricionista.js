document.addEventListener("DOMContentLoaded", () => {
  mostrarSolicitudes();

  document.getElementById("btn-borrar").addEventListener("click", () => {
    limpiarHistorial();
    mostrarSolicitudes();
    Swal.fire("Listo", "Se borraron todas las solicitudes.", "info");
  });
});

function mostrarSolicitudes() {
  const lista = document.getElementById("lista-solicitudes");
  const historial = obtenerHistorial();
  lista.innerHTML = "";

  if (historial.length === 0) {
    lista.innerHTML = "<li>No hay solicitudes registradas aún.</li>";
    return;
  }

  historial.forEach((s, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>Solicitud ${i + 1}</strong><br>
      Fecha: ${s.fecha}<br>
      Servicios: ${s.items.join(", ")}<br>
      Total: $${s.total}
    `;
    lista.appendChild(li);
  });
}
