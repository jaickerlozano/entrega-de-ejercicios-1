// 9. Lista de Tareas con LocalStorage
// Objetivo del ejercicio:Practicar persistencia de datos con localStorage.

// Crea una aplicación de lista de tareas.

// Cada tarea debe incluir un texto y un checkbox para marcarla como completada.
// Las tareas se deben guardar en localStorage para que persistan incluso si la página se recarga.
// Debe incluir un botón para limpiar todas las tareas completadas y actualizar el localStorage.

// --- Función para actualizar la lista ---
function actualizarLista() {
   if (texto.value.trim() === "") return;

   lista1.agregarTarea(texto.value);
   lista1.mostrarEnDOM();

   texto.value = "";
   texto.focus();
}

// --- Lista de tareas ---
class ListaDeTareas {
   #tareas;

   constructor() {
      // Si hay tareas en localStorage, las cargamos
      const guardadas = JSON.parse(localStorage.getItem('tareas')) || [];
      this.#tareas = guardadas;

      // También las mostramos en pantalla
      this.mostrarEnDOM();
   }

   agregarTarea(descripcion) {
      this.#tareas.push({
         id: Date.now() + Math.random(), // id simple
         descripcion,
         completada: false
      });

      this.#localStorage();
   }

   marcarTarea(id, estado) {
      this.#tareas = this.#tareas.map(tarea =>
         tarea.id === id
            ? { ...tarea, completada: estado }
            : tarea
      );

      this.#localStorage();
   }

   eliminarTarea() {
      // Filtrar tareas que NO estén completadas
      this.#tareas = this.#tareas.filter(tarea => tarea.completada === false);

      this.#localStorage();

      // Volver a renderizar
      this.mostrarEnDOM();
   }

   mostrarEnDOM() {
      // Limpiar lista existente
      lista.innerHTML = "";

      // Crear cada tarea visualmente
      this.#tareas.forEach(t => {
         const li = document.createElement("li");
         li.textContent = t.descripcion;

         const checkbox = document.createElement("input");
         checkbox.type = "checkbox";
         checkbox.checked = t.completada;

         li.prepend(checkbox);
         lista.appendChild(li);

         // Cuando se cambia el checkbox → actualizar estado y guardar
         checkbox.addEventListener('click', () => {
            lista1.marcarTarea(t.id, checkbox.checked);
            btnLimpiar.disabled = !checkbox.checked;
         });
      });
   }

   #localStorage() {
      localStorage.setItem('tareas', JSON.stringify(this.#tareas));
   }
}

// --- DOM ---
const texto = document.getElementById('input');
texto.focus();
const btnAgregar = document.getElementById('btnAgregarTarea');
const btnLimpiar = document.getElementById('btnLimpiarTareas');
btnLimpiar.disabled = true;
const lista = document.getElementById('lista');

// --- Nueva instancia de una lista ---
const lista1 = new ListaDeTareas();

// --- Eventos ---
btnAgregar.addEventListener('click', actualizarLista);
btnLimpiar.addEventListener('click', () => lista1.eliminarTarea());