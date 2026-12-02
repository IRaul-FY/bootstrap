class Enemigo {
  constructor() {
    this.posX = random(50, 750);
    this.posY = random(-200, -50);
    this.vel = 1.5;

    this.cuadroActual = 0;
    this.contadorAnim = 0;
  }

  mover() {
    this.posY += this.vel;
    if (this.posY > 420) {
      this.reaparecer();
    }
  }

  animar() {
    this.contadorAnim++;
    if (this.contadorAnim >= 8) {
      this.contadorAnim = 0;
      this.cuadroActual++;
      if (this.cuadroActual >= spritesEnemigo.length) {
        this.cuadroActual = 0;
      }
    }
  }

  reaparecer() {
    this.posY = random(-200, -50);
    this.posX = random(50, 750);
  }

  dibujar() {
    this.animar();

    push();
    imageMode(CENTER);
    image(spritesEnemigo[this.cuadroActual], this.posX, this.posY, 36, 48);
    pop();

    this.mover();
  }
}
