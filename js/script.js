document.addEventListener('DOMContentLoaded', function () {


    //variable donde se obtiene  el id del fomulario
    const formulario = document.getElementById('formularioContacto');


    formulario.addEventListener('submit', function (e) {
        //CReacion de variablels donde se obtienen los ids de los campos del formulario
        const inputMombre = document.querySelector('#inputNombre').value.trim();
        const inputCorreo = document.querySelector('#InputEmail1').value.trim();
 

        // Validar campo vacíos
        if (inputMombre === "" || inputCorreo === "") {
          //  e.preventDefault(); // Detiene el envío del formulario
            mostrarAlerta("Por favor, completa los campos del formulario.", "error");
            return;
        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(inputMombre)) {
            //e.preventDefault(); // Detiene el envío del formulario
            mostrarAlerta("el campo nombre, no acepta números", "error");
            return;
        }


        //  Validar formato de correo básico
        if (!inputCorreo.includes("@")) {
            //e.preventDefault();
            mostrarAlerta("Por favor, ingresa un correo electrónico válido.", "error");
            return;
        } else if (!inputCorreo.includes(".")) {
            //e.preventDefault();
            mostrarAlerta(`Por favor, al correo ${inputCorreo}, le hace falta dominio \n Ejemplo:nombre@ejemplo.com`, "error");
            return;
        }

        //e.preventDefault();
        mostrarAlerta("Formulario enviado con éxito", "info");
        formulario.reset();
    });


    function mostrarAlerta(mensaje, tipo) {
        const alerta = document.querySelector("#alertaCorrecta");
       
        console.log(tipo);
        if (tipo === "info") {
            alerta.innerHTML = `
            <div class="alert alert-success d-flex align-items-center" fade show role="alert">
            <strong>${mensaje}</strong>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close">
            </button>
            </div>`
          

        } else if (tipo === "error") {
            const alerta = document.querySelector("#alertaCorrecta");
            alerta.innerHTML = `<div class="alert alert-warning d-flex align-items-center" fade show role="alert">
            <strong>${mensaje}</strong>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`
          
        }
    }
});
