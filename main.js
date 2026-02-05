let carrito = [];

const contenedorMuffins = document.querySelector("#contenedor-muffins");
const iconoCarrito = document.querySelector(".carrito");
const contenedorCarrito = document.querySelector("#carrito");



fetch("assets/data/muffins.json")
  .then(response => response.json())
  .then(data => {
    renderizarMuffins(data);
  })
  .catch(error => {
    console.error("Error cargando muffins:", error);
  });



function renderizarMuffins(muffins) {
  contenedorMuffins.innerHTML = "";

  muffins.forEach(muffin => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="assets/img/${muffin.imagen}" alt="${muffin.nombre}">
      <h3>${muffin.nombre}</h3>
      <p>Precio: $${muffin.precio}</p>
      <button>Agregar al carrito</button>
    `;

    const boton = card.querySelector("button");
    boton.addEventListener("click", () => agregarAlCarrito(muffin));

    contenedorMuffins.appendChild(card);
  });
}


iconoCarrito.addEventListener("click", () => {
  contenedorCarrito.style.display =
    contenedorCarrito.style.display === "block" ? "none" : "block";
});


 function agregarAlCarrito(muffin) {
  const existe = carrito.find(item => item.id === muffin.id);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({
      ...muffin,
      cantidad: 1
    });
  }

  mostrarCarrito();

  Swal.fire({
    title: "¡Agregado al carrito! ",
    text: muffin.nombre,
    icon: "success",
    timer: 1500,
    showConfirmButton: false
  });
}


function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  carrito.forEach(prod => {
    const item = document.createElement("p");
    item.textContent = `${prod.nombre} x${prod.cantidad} - $${prod.precio * prod.cantidad}`;
    lista.appendChild(item);
  });

  calcularTotal();
}

function calcularTotal() {
  const total = carrito.reduce(
    (acc, prod) => acc + prod.precio * prod.cantidad,
    0
  );

  document.getElementById("total").textContent = `Total: $${total}`;

}


const botonVaciar = document.getElementById("vaciar-carrito");
botonVaciar.addEventListener("click", () => {
  carrito = [];
  mostrarCarrito();
});