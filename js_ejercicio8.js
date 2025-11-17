// 8. Contador de Palabras y Caracteres
// Objetivo del ejercicio: Practicar eventos en tiempo real y manipulación avanzada del DOM.
// Ejercicio:
// Crea una página con un campo de texto donde el usuario pueda escribir un párrafo.
// • Muestra en tiempo real el número de caracteres y palabras ingresados debajo del campo.
// • Palabras deben ser separadas por espacios, y los caracteres no deben incluir espacios ni saltos de
// línea.

// --- Función principal de actualización ---
function actualizarContadores() {
   // Tomamos el texto tal cual lo tiene el textarea
   let textoIngresado = texto.value;

   // Eliminamos caracteres especiales para el conteo de palabras
   const soloLetrasYNumeros = textoIngresado.replace(/[^a-zA-Z0-9\s]/g, "");
   // Contar palabras (separadas por espacios)
   const palabras = soloLetrasYNumeros
      .trim()
      .split(/\s+/)
      .filter(palabra => palabra.length > 0);

   const cantidadPalabras = palabras.length;

   // Contar caracteres SIN espacios ni saltos de línea
   const cantidadCaracteres = textoIngresado.replace(/\s+/g, "").length;

   // Mostrar
   cantidadesPalabras.textContent = `Total de palabras escritas = ${cantidadPalabras}`;
   cantidadesCaracteres.textContent = `Total de caracteres = ${cantidadCaracteres}`;
}

// --- DOM ---
const texto = document.getElementById('texto');
const contenedorCantidades = document.getElementById('contenedorCantidades');

const cantidadesPalabras = document.createElement('span');
cantidadesPalabras.classList.add('span1');
cantidadesPalabras.textContent = `Total de palabras escritas = 0`;

const cantidadesCaracteres = document.createElement('span');
cantidadesCaracteres.classList.add('span2');
cantidadesCaracteres.textContent = `Total de caracteres = 0`;

contenedorCantidades.appendChild(cantidadesPalabras);
contenedorCantidades.appendChild(cantidadesCaracteres);

// --- Evento en tiempo real ---
texto.addEventListener('input', actualizarContadores);





