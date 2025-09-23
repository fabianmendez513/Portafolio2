export function crearFormulario(agregarProducto) {
  const div = document.createElement("div");

  const inputNombre = document.createElement("input");
  inputNombre.placeholder = "Producto";

  const inputPrecio = document.createElement("input");
  inputPrecio.type = "number";
  inputPrecio.placeholder = "Q 0.00";

  const btn = document.createElement("button");
  btn.textContent = "Agregar";

  btn.addEventListener("click", () => {
    if (inputNombre.value && inputPrecio.value) {
      agregarProducto(inputNombre.value, parseFloat(inputPrecio.value));
      inputNombre.value = "";
      inputPrecio.value = "";
    }
  });

  div.appendChild(inputNombre);
  div.appendChild(inputPrecio);
  div.appendChild(btn);

  return div;
}
