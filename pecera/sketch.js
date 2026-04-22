
function setup() {
  createCanvas(400, 400);
  background(255);

background(247, 247, 247);


background(89, 216, 255);

var centerX = 200;
var centerY = 100;
var bodyLength = 118;
var bodyHeight = 74;
var bodyColor = color(182, 207, 71);
var tailWidth = bodyLength/4;
var tailHeight = bodyHeight/2;

var drawFish = function(centerX,centerY,bodyLength,bodyHeight,tailWidth,tailHeight){


noStroke();
fill(bodyColor);
// body
ellipse(centerX, centerY, bodyLength, bodyHeight);
// tail

triangle(centerX-bodyLength/2, centerY,
         centerX-bodyLength/2-tailWidth, centerY-tailHeight,
         centerX-bodyLength/2-tailWidth, centerY+tailHeight);
// eye
fill(33, 33, 33);
ellipse(centerX+bodyLength/4, centerY, bodyHeight/5, bodyHeight/5);
   
};
drawFish(75,150,89,55,29,24);
drawFish(206,201,89,99,61,31);
drawFish(265,98,130,38,29,24);




noLoop();}