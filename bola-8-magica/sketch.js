
function setup() {
  createCanvas(400, 400);
  background(255);

background(247, 247, 247);


fill(0, 0, 0);
ellipse(200, 200, 375, 375);
fill(60, 0, 255);
triangle(200, 104, 298, 281, 104, 280);
fill(255, 255, 255);
var answer = floor(random(1, 6));
if (answer === 1) {
    text("NO", 186, 219);
  }
if (answer === 2) {
    text("SI TU LO DICES", 154, 224);
  }
if (answer === 3) {
    text("YO DIRIA QUE SI", 150, 224);
  }
if (answer===4) {
    text("NI DE COÑA", 165, 224);
  }
else if (answer === 5) {
    text("¿QUE HAS DICHO?", 144, 224);
    text("NO TE HE ESCUCHADO",131,241);
  }



noLoop();}