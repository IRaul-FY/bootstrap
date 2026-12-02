//video: Ivan Ferrin
// https://youtu.be/G7FwlCNEHcc

let miJuego;
let imgFinal;
let imgFondo;
let musica;

let spritesArriba = [];
let spritesIzquierda = [];
let spritesCorrer = [];
let spritesEnemigo = [];

function preload() {
  imgFinal = loadImage('Data/final.jpg');
  imgFondo = loadImage('Data/fondo.png');
  musica = loadSound('musica.mp3');

  spritesArriba.push(loadImage('Data/arriba_0.png'));
  spritesArriba.push(loadImage('Data/arriba_1.png'));
  spritesArriba.push(loadImage('Data/arriba_2.png'));

  spritesIzquierda.push(loadImage('Data/izquierd_0.png'));
  spritesIzquierda.push(loadImage('Data/izquierd_1.png'));
  spritesIzquierda.push(loadImage('Data/izquierd_2.png'));

  spritesCorrer.push(loadImage('Data/correr_0.png'));
  spritesCorrer.push(loadImage('Data/correr_1.png'));
  spritesCorrer.push(loadImage('Data/correr_2.png'));

  spritesEnemigo.push(loadImage('Data/enemi_0.png'));
  spritesEnemigo.push(loadImage('Data/enemi_1.png'));
  spritesEnemigo.push(loadImage('Data/enemi_2.png'));
  spritesEnemigo.push(loadImage('Data/enemi_3.png'));
  spritesEnemigo.push(loadImage('Data/enemi_4.png'));
}

function setup() {
  createCanvas(800, 400);
  noSmooth();
  miJuego = new Juego();
}

function draw() {
  miJuego.dibujar();
}

function keyPressed() {
  if (miJuego.estado === "inicio" && keyCode === ENTER) {
    userStartAudio();
    miJuego.estado = "jugando";

    if (!musica.isPlaying()) {
      musica.setVolume(0.05);
      musica.loop();
    }
  } else if (miJuego.estado === "jugando") {
    miJuego.personaje.teclaPresionada(keyCode);
  } else {
    miJuego.teclaPresionada(keyCode);
  }
  return false;
}
