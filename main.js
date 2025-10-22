let carrito = [];
let servicios = [];

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const resp = await fetch("data/servicios.json");
    servicios = await resp.json();
    renderServicios(servicios);
  } catch (error) {
    Swal.fire("Error", "No se pudieron cargar los servicios.", "error");
  }

  document.getElementById("lista-servicios").addEventListener("click", e => {
    if (e.target.classList.contains("btn-agregar")) {
      const id = parseInt(e.target.dataset.id);
      const servicio = servicios.find(s => s.id === id);
      carrito.push(servicio);
      actualizarCarrito();
    }
  });

  document.getElementById("btn-solicitar").addEventListener("click", () => {
    if (carrito.length === 0) {
      Swal.fire("Atención", "No seleccionaste ningún servicio.", "warning");
      return;
    }

    const total = carrito.reduce((acc, s) => acc + s.precio, 0);
    guardarHistorial({
      fecha: new Date().toLocaleString(),
      total,
      items: carrito.map(s => s.nombre)
    });

    Swal.fire("¡Gracias!", "Tu solicitud fue enviada correctamente.", "success");
    carrito = [];
    actualizarCarrito();
    mostrarHistorial();
  });

  document.getElementById("btn-limpiar").addEventListener("click", () => {
    limpiarHistorial();
    mostrarHistorial();
  });

  mostrarHistorial();
});

function actualizarCarrito() {
  const lista = document.getElementById("items-carrito");
  lista.innerHTML = "";
  carrito.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s.nombre + " - $" + s.precio;
    lista.appendChild(li);
  });
  const total = carrito.reduce((acc, s) => acc + s.precio, 0);
  document.getElementById("total").textContent = "Total: $" + total;
}

function mostrarHistorial() {
  const lista = document.getElementById("historial-lista");
  const historial = obtenerHistorial();
  lista.innerHTML = "";

  historial.forEach(h => {
    const li = document.createElement("li");
    li.textContent = `${h.fecha} - ${h.items.join(", ")} - Total: $${h.total}`;
    lista.appendChild(li);
  });
}
