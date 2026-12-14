const movimientoCompleto = matchMedia("(prefers-reduced-motion: no-preference)");

function prepararEntradas() {
  if (!("IntersectionObserver" in window)) return;

  const entradas = new Map();
  const tarjetas = [...document.querySelectorAll("#labor .tarjeta")];
  tarjetas.forEach((tarjeta) => entradas.set(tarjeta, [tarjeta]));

  const fotos = [...document.querySelectorAll(".mosaico img")];
  for (let indice = 0; indice < fotos.length; indice += 2) {
    entradas.set(fotos[indice], fotos.slice(indice, indice + 2));
  }

  const titulo = document.querySelector("#impacto h2");
  if (titulo) {
    entradas.set(titulo, [titulo, ...document.querySelectorAll("#impacto .indicador")]);
  }

  const rejilla = tarjetas[0]?.parentElement;
  const observador = new IntersectionObserver((cambios) => {
    for (const cambio of cambios) {
      if (!cambio.isIntersecting) continue;

      const elemento = cambio.target;
      const grupo = entradas.get(elemento);
      observador.unobserve(elemento);
      entradas.delete(elemento);
      if (!movimientoCompleto.matches) continue;

      const indiceTarjeta = tarjetas.indexOf(elemento);
      const columnas = indiceTarjeta < 0 ? 1 :
        getComputedStyle(rejilla).gridTemplateColumns.split(" ").length;

      grupo.forEach((miembro, indice) => {
        const paso = indiceTarjeta < 0 ? indice : indiceTarjeta % columnas;
        miembro.style.setProperty("--retraso", `calc(${paso} * var(--paso-entrada))`);
        miembro.classList.add("entrada-activa");
      });
    }
  }, { rootMargin: "0px 0px -16px 0px" });

  for (const elemento of entradas.keys()) observador.observe(elemento);

  movimientoCompleto.addEventListener("change", () => {
    if (movimientoCompleto.matches) return;
    document.querySelectorAll(".entrada-activa").forEach((elemento) => {
      elemento.classList.remove("entrada-activa");
    });
  });
}

function prepararCronologia() {
  const cronologia = document.querySelector(".cronologia");
  const hitos = [...(cronologia?.children ?? [])].filter((elemento) => elemento.matches("li"));
  if (!hitos.length) return;

  let cuadro = 0;
  let avanceAnterior;

  function dibujar() {
    cuadro = 0;
    if (!movimientoCompleto.matches) {
      cronologia.classList.remove("con-trazado");
      return;
    }

    const { top, height } = cronologia.getBoundingClientRect();
    if (!height) return;
    const cursor = innerHeight * .72;
    const avance = Math.max(0, Math.min(1, (cursor - top) / height));
    if (avance === avanceAnterior && (avance === 0 || avance === 1) &&
        cronologia.classList.contains("con-trazado")) return;

    // El umbral de cada marcador coincide con la punta del trazo.
    const centro = parseFloat(getComputedStyle(hitos[0], "::before").top);
    const alcanzados = hitos.map((hito) => hito.getBoundingClientRect().top + centro <= cursor);

    avanceAnterior = avance;
    cronologia.style.setProperty("--avance", avance);
    cronologia.classList.add("con-trazado");
    hitos.forEach((hito, indice) => hito.classList.toggle("hito-alcanzado", alcanzados[indice]));
  }

  function solicitarDibujo() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }

  function ajustarPreferencia() {
    if (movimientoCompleto.matches) {
      window.addEventListener("scroll", solicitarDibujo, { passive: true });
    } else {
      window.removeEventListener("scroll", solicitarDibujo);
    }
    solicitarDibujo();
  }

  window.addEventListener("resize", solicitarDibujo);
  window.addEventListener("pageshow", solicitarDibujo);
  if ("ResizeObserver" in window) {
    const dimensiones = new ResizeObserver(solicitarDibujo);
    dimensiones.observe(cronologia);
    dimensiones.observe(document.body);
  }
  movimientoCompleto.addEventListener("change", ajustarPreferencia);
  ajustarPreferencia();
}

function completarDialogoNativo() {
  if ("commandForElement" in HTMLButtonElement.prototype) return;

  const aviso = document.querySelector("#aviso-donacion");
  if (typeof aviso?.showModal !== "function") return;

  let origen;
  for (const boton of document.querySelectorAll('[commandfor="aviso-donacion"]')) {
    boton.addEventListener("click", () => {
      origen = boton;
      aviso.showModal();
    });
  }
  aviso.addEventListener("close", () => origen?.focus());
}

completarDialogoNativo();
prepararEntradas();
prepararCronologia();
