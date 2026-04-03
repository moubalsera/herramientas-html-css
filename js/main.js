import { gsap } from "gsap";

document.addEventListener("DOMContentLoaded", () => {
  const tarjetas = document.querySelectorAll(".tarjeta");
  if (tarjetas.length > 0) {
    gsap.from(tarjetas, {
      opacity: 0,
      y: 30,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
    });
  }

  const heroTitle = document.querySelector(".hero__title");
  const heroSub = document.querySelector(".hero__subtitle");
  const heroCta = document.querySelector(".hero__cta");
  if (heroTitle) {
    gsap.from([heroTitle, heroSub, heroCta], {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
    });
  }

  const input = document.getElementById("filtro-pizza");
  const btnLimpiar = document.getElementById("btn-limpiar");
  const sinResultados = document.getElementById("sin-resultados");

  if (input) {
    input.addEventListener("input", filtrar);
    btnLimpiar.addEventListener("click", () => {
      input.value = "";
      filtrar();
      input.focus();
    });
  }

  function filtrar() {
    const termino = input.value.trim().toLowerCase();
    const tarjetasCarta = document.querySelectorAll("#lista-pizzas .tarjeta");
    let visibles = 0;

    tarjetasCarta.forEach((tarjeta) => {
      const nombre = tarjeta.dataset.nombre || "";
      const coincide = nombre.includes(termino);
      tarjeta.style.display = coincide ? "" : "none";
      if (coincide) visibles++;
    });

    if (sinResultados) {
      sinResultados.classList.toggle(
        "visible",
        visibles === 0 && termino !== "",
      );
    }
  }
});
