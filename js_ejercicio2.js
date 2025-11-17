// Contador de Clics
// Crea una página con un botón que diga "Contar clics" y un texto inicial que muestre "Clics: 0". Cada vez que se haga clic en el botón, el texto debe actualizarse para mostrar el número total de clics realizados.

const btnClics = document.getElementById('contador');
const numeroDeClics = document.getElementById('numeroDeClics');

let contador = 0;

btnClics.addEventListener('click', () => {
    contador++;
    numeroDeClics.textContent = `Clics: ${contador}`;
})
