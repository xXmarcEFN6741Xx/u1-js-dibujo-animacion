
function setup() {
  createCanvas(400, 400);
  background(255);

    var xPos = 338;
var yPos = 30;

draw = function() {
   noStroke();
    background(29, 40, 115);
    fill(255, 242, 0);
    ellipse(xPos, yPos, 10, 10);

fill(247, 5, 5);

rect(-xPos, 300, -54, 30);
rect(-xPos+33, 310, -34, 18);
fill(5, 5, 5);
ellipse(-xPos, 333, 26, 27);
ellipse(-xPos-51, 333, 26, 27);
fill(0, 255, 255);
rect(-xPos-1, 300, -39, 16);
yPos++;
xPos--;
};



noLoop();}