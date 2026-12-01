import { crearMono, crearPapel, crearTallo } from "./envoltorio";
import { dibujarFondo } from "./fondo";
import { iniciarMusica } from "./musica";
import { crearRamo } from "./ramo";
import { dibujarRamo } from "./render";

const TEXTO_ARRIBA = "PARA TI";
const VELOCIDAD_GIRO = 0.2;
const SENSIBILIDAD = 0.008;
const INCLINACION_MIN = -0.2;
const INCLINACION_MAX = 0.9;

const lienzo = document.getElementById("lienzo") as HTMLCanvasElement;
const ctx = lienzo.getContext("2d") as CanvasRenderingContext2D;
const puntos = [...crearPapel(), ...crearRamo(), ...crearMono(), ...crearTallo()];

let ancho = 0;
let alto = 0;
let angulo = 0;
let inclinacion = 0.3;
let velocidad = VELOCIDAD_GIRO;
let tAnterior = 0;
let arrastrando = false;
let ultimoX = 0;
let ultimoY = 0;

function ajustarTamano(): void {
  const dpr = window.devicePixelRatio || 1;
  ancho = window.innerWidth;
  alto = window.innerHeight;
  lienzo.width = ancho * dpr;
  lienzo.height = alto * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function dibujarTextos(): void {
  ctx.font = "13px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "rgba(255, 210, 220, 0.9)";
  ctx.fillText(TEXTO_ARRIBA, ancho / 2, alto * 0.07);
  ctx.textAlign = "left";
}

// arrastrar con el mouse o el dedo: horizontal gira, vertical inclina
lienzo.addEventListener("pointerdown", (e) => {
  arrastrando = true;
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  lienzo.setPointerCapture(e.pointerId);
});
lienzo.addEventListener("pointermove", (e) => {
  if (!arrastrando) return;
  const dx = e.clientX - ultimoX;
  angulo += dx * SENSIBILIDAD;
  velocidad = dx * SENSIBILIDAD * 60;
  inclinacion = Math.min(INCLINACION_MAX, Math.max(INCLINACION_MIN, inclinacion + (e.clientY - ultimoY) * SENSIBILIDAD));
  ultimoX = e.clientX;
  ultimoY = e.clientY;
});
lienzo.addEventListener("pointerup", () => (arrastrando = false));
lienzo.addEventListener("pointercancel", () => (arrastrando = false));

function cuadro(ms: number): void {
  const t = ms / 1000;
  const dt = Math.min(0.05, t - tAnterior);
  tAnterior = t;
  if (!arrastrando) {
    // la velocidad vuelve suave a la de giro automático, así el soltar tiene inercia
    velocidad += (VELOCIDAD_GIRO - velocidad) * (1 - Math.exp(-dt * 1.2));
    angulo += velocidad * dt;
  }
  dibujarFondo(ctx, ancho, alto, t);
  dibujarRamo(ctx, puntos, angulo, inclinacion, ancho, alto);
  dibujarTextos();
  requestAnimationFrame(cuadro);
}

window.addEventListener("resize", ajustarTamano);
ajustarTamano();
iniciarMusica();
requestAnimationFrame(cuadro);
