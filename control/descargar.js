function descargar(nombreContenedor) {
  const div = document.getElementById(nombreContenedor);

  html2canvas(div).then(canvas => {
    const enlace = document.createElement("a");
    enlace.href = canvas.toDataURL("image/png"); // ✅ corregido
    enlace.download = "hola_mundo.png";
    enlace.click(); // ✅ fuerza la descarga automática
  });
}

export { descargar }
//libreria necesaria para el html (index.html )
//<script src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2.min.js"></script>