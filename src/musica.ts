const VOLUMEN = 0.3;
const SEGUNDOS_ENTRADA = 2;
const EVENTOS_GESTO = ["pointerdown", "keydown"];

// el botón solo aparece si public/musica.mp3 existe; intenta sonar al cargar y, si el navegador lo bloquea, suena con el primer gesto
export function iniciarMusica(): void {
  const boton = document.getElementById("musica") as HTMLButtonElement;
  const audio = new Audio("./musica.mp3");
  audio.loop = true;
  audio.preload = "auto";

  let temporizador = 0;
  function subirVolumen(): void {
    window.clearInterval(temporizador);
    temporizador = window.setInterval(() => {
      audio.volume = Math.min(VOLUMEN, audio.volume + VOLUMEN / (SEGUNDOS_ENTRADA * 20));
      if (audio.volume >= VOLUMEN) window.clearInterval(temporizador);
    }, 50);
  }

  function marcar(suena: boolean): void {
    boton.classList.toggle("activo", suena);
    boton.setAttribute("aria-label", suena ? "Silenciar música" : "Activar música");
  }

  function alPrimerGesto(e: Event): void {
    if (e.target !== boton) sonar().catch(() => {});
  }

  function esperarGesto(activar: boolean): void {
    for (const evento of EVENTOS_GESTO) {
      if (activar) document.addEventListener(evento, alPrimerGesto);
      else document.removeEventListener(evento, alPrimerGesto);
    }
  }

  function sonar(): Promise<void> {
    audio.volume = 0;
    return audio.play().then(() => {
      esperarGesto(false);
      marcar(true);
      subirVolumen();
    });
  }

  boton.addEventListener("click", () => {
    if (!boton.classList.contains("activo")) return void sonar().catch(() => {});
    esperarGesto(false);
    audio.pause();
    marcar(false);
  });

  audio.addEventListener("loadedmetadata", () => {
    boton.hidden = false;
    sonar().catch(() => esperarGesto(true));
  });
}
