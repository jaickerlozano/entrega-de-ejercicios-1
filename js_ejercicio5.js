// 5. Calculadora Sencilla
// Objetivo del ejercicio: Practicar la manipulación de formularios, eventos, y lógica básica de
// JavaScript.
// Ejercicio:
// Crea una página con dos campos de entrada de números y cuatro botones: "Sumar", "Restar",
// "Multiplicar", y "Dividir".
// ● Al hacer clic en cualquiera de los botones, debe mostrarse el resultado de la operación en un
// área de texto o debajo de los botones.
// ● Asegúrate de validar los datos para evitar errores (como división por cero o entradas vacías).

// Clase Calculadora
class Calculadora {
    constructor(valor1 = 0, valor2 = 0) {
        this.valor1 = valor1;
        this.valor2 = valor2;
    }

    #validarNumero(numero1, numero2) {
        if (numero1 === '' || numero2 === '' || isNaN(numero1) || isNaN(numero2)) {
            throw new Error('Debes ingresar números válidos en ambos campos');
        }
    }

    #validarDivision(divisor) {
        if (divisor === 0) throw new Error('No se puede dividir por 0. Intente nuevamente');
    }

    sumar() {
        this.#validarNumero(this.valor1, this.valor2);
        return this.valor1 + this.valor2;
    }

    restar() {
        this.#validarNumero(this.valor1, this.valor2);
        return this.valor1 - this.valor2;
    }

    multiplicar() {
        this.#validarNumero(this.valor1, this.valor2);
        return this.valor1 * this.valor2;
    }

    dividir() {
        this.#validarNumero(this.valor1, this.valor2);
        this.#validarDivision(this.valor2);
        return this.valor1 / this.valor2;
    }
}

// 📌 DOM
const numero1 = document.getElementById('numero1');
const numero2 = document.getElementById('numero2');
const buttons = document.querySelectorAll('button');
const imprimirResultado = document.getElementById('resultado');

// Enfocar el primer input al cargar
window.addEventListener('DOMContentLoaded', () => numero1.focus());

// Eventos
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const calculadora = new Calculadora(Number(numero1.value), Number(numero2.value));

        try {
            let resultado;
            switch (button.dataset.button) {
                case 'sumar':
                    resultado = calculadora.sumar();
                    break;
                case 'restar':
                    resultado = calculadora.restar();
                    break;
                case 'multiplicar':
                    resultado = calculadora.multiplicar();
                    break;
                case 'dividir':
                    resultado = calculadora.dividir();
                    break;
            }

            // ✅ Mostrar resultado exitoso
            imprimirResultado.textContent = `Resultado = ${resultado}`;
            imprimirResultado.classList.add('success');
            imprimirResultado.classList.remove('error');

        } catch (error) {
            // ❌ Mostrar errores de validación
            imprimirResultado.textContent = error.message;
            imprimirResultado.classList.add('error');
            imprimirResultado.classList.remove('success');
        }
    });
});
