export function mostrarLista(lista, eliminarProducto) {
  const ul = document.getElementById("lista");
  ul.innerHTML = "";

  lista.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - Q ${item.precio.toFixed(2)}`;

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.addEventListener("click", () => eliminarProducto(index));

    li.appendChild(btn);
    ul.appendChild(li);
  });
}
