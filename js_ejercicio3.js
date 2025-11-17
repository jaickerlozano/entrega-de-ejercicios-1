// Lista Dinámica
// Objetivo del ejercicio: Trabajar con la creación, eliminación y manipulación de elementos del DOM.

// Crea una página con un campo de texto, un botón que diga "Agregar", y una lista vacía debajo.

// Cuando el usuario escriba un texto y haga clic en "Agregar", el texto debe añadirse como un nuevo elemento de la lista
// Añade un botón al lado de cada elemento para eliminarlo de la lista.

const btnAgregar = document.getElementById('agregar');
const input = document.getElementById('input');
const ul = document.getElementById('lista');


btnAgregar.addEventListener('click', () => {
    // Evitar agregar textos vacíos
    if (input.value.trim() === '') return;

    // Se crea el nuevo elemento de la lista
    const li = document.createElement('li');
    li.style.marginBottom = '5px';
    li.textContent = input.value;

    // Se crea el botón de eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.style.marginLeft = '5px';

    // Evento para borrar el li cuando se haga click en el botón de eliminar
    btnEliminar.addEventListener('click', () => {
        ul.removeChild(li);
    });

    // Agregar botón dentro del <li>
    li.appendChild(btnEliminar);

    // Insertar el <li> en la lista
    ul.appendChild(li);

    // Limpiar el input
    input.value = '';
});
