// 7. Generador de Contraseñas Aleatorias
// Objetivo del ejercicio: Practicar generación de cadenas aleatorias y uso de formularios.
// Ejercicio:
// Crea una página con un campo de entrada para especificar la longitud de una contraseña y un botón que
// diga “Generar contraseña”.
// • Al hacer clic en el botón, se debe mostrar una contraseña generada aleatoriamente usando
// letras, números y caracteres especiales.
// • Si la longitud es menor a 4 o el campo está vacío, muestra un mensaje de error indicando que la
// longitud debe ser mayor o igual a 4.

// Función generar contraseña
function generatePassword() {
  try {
      const charsAmount = chars.length; // tamaño de la cadena
      const length = Number(input.value); // Entrada que se transforma a número

      if (length < 4 || !length) throw new Error('Debe ingresar un número mayor a 4'); //Devuelve un mensaje con un error
      
      // Se limpia la variable antes de utilizar
      password = '';

      // Genera la contraseña
      for (let i = 0; i < length; i++) {
        const randomChar = chars.charAt(Math.floor(Math.random() * charsAmount));
        password += randomChar;
      }

      //Generar contraseña
      generateMessage(`🔑 Contraseña generada: ${password}`);

  } catch (error) {
      generateMessage(error.message); // ✅ mensaje legible
  }
}

// Función para crear mensaje de salida
function generateMessage(text) {
  //Se crea contenedor donde se mostrará la clave generada
  message.textContent = text;
}

//Variables
let password = '';
let chars = 'abcdefghijklmnopqrstuvwxyz';
chars = chars + chars.toLocaleUpperCase() + '0123456789' + '.,;:-_+*/¡!?¿#$%/()=';

//DOM
const input = document.getElementById('entrada');
const generatorBtn = document.getElementById('generarPassword');
const container = document.getElementById('container');
const message = document.createElement('p');
container.appendChild(message);

//Eventos
generatorBtn.addEventListener('click', generatePassword);
