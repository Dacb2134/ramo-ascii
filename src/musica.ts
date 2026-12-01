const EVENTOS_GESTO = ["pointerdown", "keydown"];

// intenta sonar apenas carga; si el navegador lo bloquea, suena con el primer gesto. El volumen lo maneja el dispositivo
export function iniciarMusica(): void {
  const boton = document.getElementById("musica") as HTMLButtonElement;
  const audio = new Audio("./musica.mp3");
  audio.loop = true;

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
    return audio.play().then(() => {
      esperarGesto(false);
      marcar(true);
    });
  }

  boton.addEventListener("click", () => {
    if (!boton.classList.contains("activo")) return void sonar().catch(() => {});
    esperarGesto(false);
    audio.pause();
    marcar(false);
  });

  audio.addEventListener("loadedmetadata", () => (boton.hidden = false));
  audio.addEventListener("error", () => esperarGesto(false));
  sonar().catch(() => esperarGesto(true));
}
