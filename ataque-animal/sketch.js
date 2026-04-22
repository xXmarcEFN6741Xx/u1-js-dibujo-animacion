
function setup() {
  createCanvas(400, 400);
  background(255);

var FX = -110;
var FY = 220;
var FW = 118;
var FH = 136;
var SHDW = 0;
draw = function() {
  noStroke(); 
    background(207, 254, 255);

    fill(130, 89, 13);
   
rect(FX-86, FY+25, FW+52, FH+20);
fill(255, 255, 255);
  rect(FX-39, FY+81, FW+-41, FH+-34);
        fill(84, 56, 7);
arc(FX, FY+27, FW-10, FH-32, SHDW, SHDW+180);



        fill(130, 89, 13);
    ellipse(FX, FY, FW, FH); // body?

stroke(0, 0, 0);
 line(FX, FY+39, FX-21, FY+27);   
line(FX, FY+39, FX+21, FY+27);    
line(FX,FY+39, FX ,FY+52);
line(FX, FY+52, FX+21, FY+63);
line(FX, FY+52, FX-21, FY+62);
noStroke();
fill(255, 255, 255);
ellipse(FX+28, FY+-10, FW-70, FH -106);
ellipse(FX-28, FY+-10, FW-70, FH -106);
fill(0, 0, 0);
rect(FX-41, FY-14, FW-94, FH-123);
rect(FX+16, FY-14, FW-94, FH-123);
fill(252, 233, 197);
triangle(FX+20, FY+-140, FX+50, FY+-38, FX+20, FY+-66);
triangle(FX-20, FY+-140, FX-50, FY+-38, FX-20, FY+-66);
fill(130, 89, 13);
triangle(FX-54, FY+-29, FX-100, FY+-11, FX-58, FY);
triangle(FX+54, FY+-29, FX+100, FY+-11, FX+58, FY);



FX++;
};


loop();}