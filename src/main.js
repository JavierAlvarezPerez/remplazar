import "./styles.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import "./styles.css";

document.getElementById("btnBuscar").addEventListener("click", () => {
  const texto = document.getElementById("texto").value;
  const entrada = document.getElementById("busqueda").value;

  if (!entrada.trim()) {
    document.getElementById("resultado").textContent = "Escribe al menos una palabra para buscar.";
    document.getElementById("textoResaltado").innerHTML = texto;
    return;
  }

  const palabras = entrada.split(",").map(p => p.trim()).filter(p => p.length > 0);
  let textoResaltado = texto;
  let totalCoincidencias = 0;

  palabras.forEach(palabra => {
    const regex = new RegExp(`\\b(${palabra})\\b`, "gi");
    const coincidencias = texto.match(regex);
    if (coincidencias) {
      totalCoincidencias += coincidencias.length;
      textoResaltado = textoResaltado.replace(regex, '<mark>$1</mark>');
    }
  });

  document.getElementById("textoResaltado").innerHTML = textoResaltado;

  if (totalCoincidencias > 0) {
    document.getElementById("resultado").textContent = `Se encontraron ${totalCoincidencias} coincidencias exactas.`;
  } else {
    document.getElementById("resultado").textContent = "No se encontraron coincidencias exactas.";
  }
});



document.getElementById("btnReemplazar").addEventListener("click", () => {
  const texto = document.getElementById("texto").value;
  const entrada = document.getElementById("busqueda").value;
  const nuevaPalabra = document.getElementById("reemplazo").value;

  if (!entrada.trim() || !nuevaPalabra.trim()) {
    document.getElementById("resultado").textContent = "Escribe una palabra a buscar y una de reemplazo.";
    return;
  }

  const palabras = entrada.split(",").map(p => p.trim()).filter(p => p.length > 0);
  let textoReemplazado = texto;
  let totalReemplazos = 0;

  palabras.forEach(palabra => {
    const regex = new RegExp(`\\b(${palabra})\\b`, "gi");
    const coincidencias = texto.match(regex);
    if (coincidencias) {
      totalReemplazos += coincidencias.length;
      textoReemplazado = textoReemplazado.replace(regex, nuevaPalabra);
    }
  });

  document.getElementById("textoResaltado").innerHTML = textoReemplazado;
  document.getElementById("texto").value = textoReemplazado;

  if (totalReemplazos > 0) {
    document.getElementById("resultado").textContent = `Se reemplazaron ${totalReemplazos} coincidencias por "${nuevaPalabra}".`;
  } else {
    document.getElementById("resultado").textContent = "No se encontraron coincidencias para reemplazar.";
  }
});
