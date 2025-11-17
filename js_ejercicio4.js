// 4. Filtro de Búsqueda en Tiempo Real
// Objetivo del ejercicio: Practicar la interacción entre eventos del DOM y lógica en JavaScript.
// Ejercicio:
// Crea una página con un campo de texto y una lista predefinida de elementos.
// ● Mientras el usuario escribe en el campo, la lista debe actualizarse en tiempo real para
// mostrar solo los elementos que contienen el texto escrito.
// Ejemplo: Si la lista contiene ["Perro", "Gato", "Pez"] y el usuario escribe "Ga", solo "Gato" debe
// quedar visible.

// Crear la lista
const lista = ['Perro', 'Gato', 'Pez', 'Loro', 'Lobo', 'Ardilla'];

// Obtener el ul de la lista
const miLista = document.getElementById('miLista');

// Insertar elementos en ul de la lista
for (const elemento of lista) {
    const nuevoElemento = document.createElement('li');
    nuevoElemento.textContent = elemento;
    miLista.appendChild(nuevoElemento);
}

// Obtener la información del input
const buscar = document.getElementById('input');

// Evento de búsqueda en tiempo real
buscar.addEventListener('keyup', () => {
    const filtro = buscar.value.toLowerCase(); // texto escrito en minúsculas
    const elementos = miLista.getElementsByTagName('li'); // todos los li

    for (const li of elementos) {
        const texto = li.textContent.toLowerCase();
        // Mostrar u ocultar según si coincide con el filtro
        if (texto.includes(filtro)) {
            li.style.display = ''; // visible
        } else {
            li.style.display = 'none'; // oculto
        }
    }
});
