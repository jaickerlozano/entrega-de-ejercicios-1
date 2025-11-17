// Crea una página web con un botón que diga "Cambiar color". Cada vez que el usuario haga clic en el botón, el color de fondo de la página debe cambiar a un color aleatorio.

let colorAleatorio = () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r} ,${g}, ${b})`;
}

const cambiarColor = document.getElementById('cambiarColor');

cambiarColor.addEventListener('click', () => {
    document.body.style.background = colorAleatorio();
})