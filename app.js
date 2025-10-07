const botonesAgregar = document.querySelectorAll('.agregar-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total');
const alerta = document.getElementById('alerta');
const mensajeAlerta = document.getElementById('mensaje-alerta');
let total = 0;

function mostrarAlerta(nombre) {
  mensajeAlerta.textContent = `${nombre} ha sido agregado al carrito.`;
  alerta.classList.remove('d-none');
  setTimeout(() => {
    alerta.classList.add('d-none');
  }, 2500);
}

botonesAgregar.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.dataset.nombre;
    const precio = parseInt(boton.dataset.precio);

    const item = document.createElement('li');
    item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
    item.innerHTML = `
      ${nombre} - COL$ ${precio.toLocaleString()}
      <button class="btn btn-sm btn-danger eliminar">Eliminar</button>
    `;

    listaCarrito.appendChild(item);
    total += precio;
    totalElemento.textContent = `COL$ ${total.toLocaleString()}`;

    mostrarAlerta(nombre);

    item.querySelector('.eliminar').addEventListener('click', () => {
      listaCarrito.removeChild(item);
      total -= precio;
      totalElemento.textContent = `COL$ ${total.toLocaleString()}`;
    });
  });
});

const btnSubir = document.getElementById("subir");
window.addEventListener("scroll", () => {
  btnSubir.style.display = window.scrollY > 200 ? "block" : "none";
});

// Contador carrito dinámico (ejemplo: si ya usas lógica, actualiza este contador)
function actualizarContadorCarrito(count) {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('d-none', count === 0);
}

// Ejemplo: cuando agregues producto usa:
// actualizarContadorCarrito(nuevoNumero);

// Comportamiento: enter en búsqueda (puedes conectar a tu lógica)
document.getElementById('searchInput')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const q = e.target.value.trim();
    if (!q) return;
    // Aquí iría la búsqueda (ej: window.location.href = `?buscar=${encodeURIComponent(q)}`)
    console.log('buscar:', q);
  }
});

