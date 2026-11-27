
  function alternarTexto(evento) {
    // Evita que la página salte hacia arriba al hacer clic en el enlace
    evento.preventDefault();

    const textoExtra = document.getElementById("texto-extra");
    const boton = document.getElementById("btn-leer");

    // Revisa si el texto está oculto o visible
    if (textoExtra.style.display === "none") {
      textoExtra.style.display = "inline"; // Muestra el texto
      boton.textContent = "Leer menos";    // Cambia el texto del enlace
    } else {
      textoExtra.style.display = "none";   // Esconde el texto
      boton.textContent = "Leer más";      // Vuelve al texto original
    }
  }


  function alternarTexto2(evento) {
    // Evita que la página salte hacia arriba al hacer clic en el enlace
    evento.preventDefault();

    const textoExtra2 = document.getElementById("mas-texto-hack");
    const boton2= document.getElementById("btn-leer2");

    // Revisa si el texto está oculto o visible
    if (textoExtra2.style.display === "none") {
      textoExtra2.style.display = "inline"; // Muestra el texto
      boton2.textContent = "Leer menos";    // Cambia el texto del enlace
    } else {
      textoExtra2.style.display = "none";   // Esconde el texto
      boton2.textContent = "Leer más";      // Vuelve al texto original
    }
  }


  
  function alternarTexto3(evento) {
    // Evita que la página salte hacia arriba al hacer clic en el enlace
    evento.preventDefault();

    const textoExtra3 = document.getElementById("mas-texto-hack2");
    const boton3= document.getElementById("btn-leer3");

    // Revisa si el texto está oculto o visible
    if (textoExtra3.style.display === "none") {
      textoExtra3.style.display = "inline"; // Muestra el texto
      boton3.textContent = "Leer menos";    // Cambia el texto del enlace
    } else {
      textoExtra3.style.display = "none";   // Esconde el texto
      boton3.textContent = "Leer más";      // Vuelve al texto original
    }
  }

  
  function alternarTexto4(evento) {
    // Evita que la página salte hacia arriba al hacer clic en el enlace
    evento.preventDefault();

    const textoExtra4 = document.getElementById("mas-texto-gestion");
    const boton4= document.getElementById("btn-leer4");

    // Revisa si el texto está oculto o visible
    if (textoExtra4.style.display === "none") {
      textoExtra4.style.display = "inline"; // Muestra el texto
      boton4.textContent = "Leer menos";    // Cambia el texto del enlace
    } else {
      textoExtra4.style.display = "none";   // Esconde el texto
      boton4.textContent = "Leer más";      // Vuelve al texto original
    }
  }