import { descargar } from "./control/descargar.js";

const listaApp = document.getElementById("app");
const nombreInput = document.getElementById("nombre");
const precioInput = document.getElementById("precio");
const agregarBtn = document.getElementById("agregar");

let compras = JSON.parse(localStorage.getItem("compras")) || [];

// Función para mostrar la lista
function render() {
  listaApp.innerHTML = "";
  let suma = 0;

  const ul = document.createElement("ul");

  compras.forEach((item, i) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - Q ${item.precio.toFixed(2)}`;

    const btnX = document.createElement("button");
    btnX.textContent = "❌";
    btnX.onclick = () => {
      compras.splice(i, 1);
      guardar();
      render();
    };

    li.appendChild(btnX);
    ul.appendChild(li);
    suma += item.precio;
  });

  listaApp.appendChild(ul);

  const total = document.createElement("p");
  total.textContent = `Total: Q ${suma.toFixed(2)}`;
  listaApp.appendChild(total);
}

// Guardar en localStorage
function guardar() {
  localStorage.setItem("compras", JSON.stringify(compras));
}

// Evento agregar
agregarBtn.addEventListener("click", () => {
  const nombre = nombreInput.value.trim();
  const precio = parseFloat(precioInput.value);

  if (nombre && !isNaN(precio)) {
    compras.push({ nombre, precio });
    guardar();
    render();
    nombreInput.value = "";
    precioInput.value = "";
  }
});

// Botón de descarga
document.getElementById("btnDescargar").addEventListener("click", () => {
  descargar("pantalla");
});

// Render al inicio
render();
