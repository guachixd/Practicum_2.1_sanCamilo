const movimientoCompleto = matchMedia("(prefers-reduced-motion: no-preference)");

function prepararMenu() {
  const boton = document.querySelector(".menu");
  const navegacion = document.getElementById(boton.getAttribute("aria-controls"));
  const abierto = () => boton.getAttribute("aria-expanded") === "true";
  const mostrar = (valor) => boton.setAttribute("aria-expanded", String(valor));

  boton.addEventListener("click", () => mostrar(!abierto()));
  navegacion.addEventListener("click", () => mostrar(false));
  boton.closest("header").addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && abierto()) {
      mostrar(false);
      boton.focus();
    }
  });
}

// El orden lo da la fila que pintó el navegador, incluso tras un cambio de ancho.
function prepararEntradas() {
  if (!("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((cambios) => {
    let indicador = 0;
    for (const { target, isIntersecting } of cambios) {
      if (!isIntersecting) continue;
      observador.unobserve(target);
      if (!movimientoCompleto.matches) continue;

      // Los indicadores comparten secuencia si entran juntos, incluso en columna.
      let paso = 0;
      if (target.classList.contains("indicador")) {
        paso = indicador++;
      } else {
        let anterior = target.previousElementSibling;
        while (anterior && anterior.offsetTop === target.offsetTop && paso < 3) {
          paso++;
          anterior = anterior.previousElementSibling;
        }
      }
      target.style.setProperty("--paso", paso);
      target.classList.add("entrada-activa");
    }
  }, { rootMargin: "0px 0px -22px" });

  document.querySelectorAll(
    ".historia__foto, #labor .tarjeta, .historia-diaria figure, #impacto h2, .indicador"
  ).forEach((elemento) => observador.observe(elemento));

  function cancelarEntradas() {
    if (movimientoCompleto.matches) return;
    document.querySelector(".portada").removeAttribute("data-enter");
    document.querySelectorAll(".entrada-activa").forEach((elemento) => {
      elemento.classList.remove("entrada-activa");
    });
  }

  movimientoCompleto.addEventListener("change", cancelarEntradas);
  cancelarEntradas();
}

function prepararCronologia() {
  const lista = document.querySelector(".cronologia");
  let hitos = [];
  let centros = [];
  let recorrido = 0;
  let cuadro = 0;
  let anterior;

  // Los centros se miden de nuevo solo si cambia la composición de la lista.
  function medir() {
    hitos = Array.from(lista.children);
    const inicio = lista.getBoundingClientRect().top;
    centros = hitos.map((hito) => {
      const marca = parseFloat(getComputedStyle(hito, "::after").top);
      return hito.getBoundingClientRect().top - inicio + marca;
    });
    recorrido = centros.length > 1 ? centros.at(-1) - centros[0] : 0;
    lista.style.setProperty("--recorrido", recorrido + "px");
    anterior = undefined;
    dibujar();
  }

  function dibujar() {
    cuadro = 0;
    if (!movimientoCompleto.matches || !hitos.length) {
      lista.classList.remove("con-trazado");
      return;
    }

    // Una misma coordenada controla la punta y el cruce de cada marcador.
    const cursor = innerHeight * .6 - lista.getBoundingClientRect().top;
    const distancia = cursor - centros[0];
    const avance = recorrido ? Math.max(0, Math.min(1, distancia / recorrido)) : Number(distancia >= 0);
    if (cursor === anterior) return;

    lista.style.setProperty("--avance", avance);
    lista.classList.add("con-trazado");
    lista.classList.toggle("en-curso", avance > 0 && avance < 1);
    hitos.forEach((hito, indice) => {
      const alcanzado = cursor >= centros[indice];
      if (anterior !== undefined && alcanzado === (anterior >= centros[indice])) return;
      hito.classList.toggle("hito-alcanzado", alcanzado);
      if (alcanzado && hito.querySelector("img")) hito.classList.add("entrada-activa");
    });
    anterior = cursor;
  }

  function solicitarDibujo() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }

  const visibilidad = new IntersectionObserver(([cambio]) => {
    window.removeEventListener("scroll", solicitarDibujo);
    if (cambio.isIntersecting && movimientoCompleto.matches) {
      window.addEventListener("scroll", solicitarDibujo, { passive: true });
    }
    solicitarDibujo();
  });
  function ajustarPreferencia() {
    visibilidad.disconnect();
    window.removeEventListener("scroll", solicitarDibujo);
    if (movimientoCompleto.matches) visibilidad.observe(lista);
    medir();
  }

  if ("ResizeObserver" in window) {
    const dimensiones = new ResizeObserver(medir);
    dimensiones.observe(lista);
    dimensiones.observe(document.body);
  }
  new MutationObserver(medir).observe(lista, { childList: true });
  window.addEventListener("resize", medir);
  window.addEventListener("pageshow", medir);
  movimientoCompleto.addEventListener("change", ajustarPreferencia);
  ajustarPreferencia();
}

function completarDialogoNativo(aviso) {
  if (typeof aviso.showModal !== "function") return;

  let origen;
  for (const boton of document.querySelectorAll(`[commandfor="${aviso.id}"]`)) {
    boton.addEventListener("click", () => {
      origen = boton;
      if (!("commandForElement" in boton)) aviso.showModal();
    });
  }
  aviso.addEventListener("close", () => origen?.focus({ preventScroll: true }));
}

// Visor de fotos con descripción (spec 009).
function prepararVisor() {
  const visor = document.querySelector("#visor");
  if (!visor || typeof visor.showModal !== "function") return;

  const foto = visor.querySelector(".visor__foto");
  const titulo = visor.querySelector("#visor-titulo");
  const descripcion = visor.querySelector(".visor__descripcion");
  const posicion = visor.querySelector(".visor__posicion");
  let grupo = [];
  let actual = 0;
  let origen = null;

  function mostrar(indice) {
    actual = (indice + grupo.length) % grupo.length;
    const figura = grupo[actual];
    const imagen = figura.querySelector("img");
    foto.src = imagen.currentSrc || imagen.src;
    foto.alt = imagen.alt;
    titulo.textContent = figura.dataset.titulo;
    descripcion.textContent = figura.dataset.descripcion;
    posicion.textContent = `${actual + 1} de ${grupo.length}`;
    foto.classList.remove("cambio");
    void foto.offsetWidth;
    foto.classList.add("cambio");
  }

  for (const seccion of document.querySelectorAll("section")) {
    const figuras = [...seccion.querySelectorAll("figure[data-descripcion]")];
    figuras.forEach((figura, indice) => {
      const imagen = figura.querySelector("img");
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "foto-abrir";
      boton.setAttribute("aria-haspopup", "dialog");
      boton.setAttribute("aria-label", `Ver en grande: ${figura.dataset.titulo}`);
      imagen.replaceWith(boton);
      boton.append(imagen);
      boton.addEventListener("click", () => {
        grupo = figuras;
        origen = boton;
        mostrar(indice);
        visor.showModal();
      });
    });
  }

  visor.querySelectorAll("[data-paso]").forEach((boton) =>
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)))
  );
  visor.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowRight") mostrar(actual + 1);
    if (evento.key === "ArrowLeft") mostrar(actual - 1);
  });
  // Cerrar al tocar el fondo, fuera del cuadro.
  visor.addEventListener("click", (evento) => {
    if (evento.target === visor) visor.close();
  });
  // Deslizar en pantallas táctiles.
  let inicioX = null;
  foto.addEventListener("pointerdown", (evento) => { inicioX = evento.clientX; });
  foto.addEventListener("pointerup", (evento) => {
    if (inicioX === null) return;
    const recorrido = evento.clientX - inicioX;
    inicioX = null;
    if (Math.abs(recorrido) > 40) mostrar(actual + (recorrido < 0 ? 1 : -1));
  });
  visor.addEventListener("close", () => origen?.focus({ preventScroll: true }));
}

prepararMenu();
document.querySelectorAll("dialog").forEach(completarDialogoNativo);

// En pantallas pequeñas se puede recorrer el mapa ampliado en ambas direcciones.
const mapa = document.querySelector("#mapa-loja");
mapa.addEventListener("toggle", () => {
  if (!mapa.open) return;
  const visor = mapa.querySelector(".mapa-ampliado__visor");
  visor.scrollLeft = (visor.scrollWidth - visor.clientWidth) / 2;
  visor.scrollTop = (visor.scrollHeight - visor.clientHeight) / 2;
});
prepararEntradas();
prepararVisor();
if ("IntersectionObserver" in window) prepararCronologia();
