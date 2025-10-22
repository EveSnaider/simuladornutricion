function renderServicios(servicios) {
  const contenedor = document.getElementById("lista-servicios");
  contenedor.innerHTML = "";

  servicios.forEach(servicio => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${servicio.nombre}</h3>
      <p>${servicio.descripcion}</p>
      <p><strong>$${servicio.precio}</strong></p>
      <button class="btn-agregar" data-id="${servicio.id}">Agregar</button>
    `;
    contenedor.appendChild(card);
  });
}
