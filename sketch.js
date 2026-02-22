let colors = ["#E9D7B0", "#E8C843", "#E8B443", "#E88243", "#E9D7B0"];

let angle = 0;
function setup() {
  createCanvas(700, 700);
  rectMode(CENTER);
  
  angleMode(DEGREES);
}

function draw() {
  background('#0B0579');
  
  
  for (let i = 0; i < 10; i++) {
    push();
    let circleAngle = map(i, 0, 9, 0, 360);
    let strokeColor = colors[i % colors.length];
    stroke(strokeColor);
    
    translate(width/2, height/2);
    scale(5);
    rotate(circleAngle + angle * i/10);
    drawTiles();
    pop();
  }


  angle += 1;
}

function drawTiles() {
  noFill();
  // stroke(random(colors));
  square(0, 0, 50);
  circle(0, 0, 50);
  triangle(-25, -25, 25, -25, 0, 25);
}

// function mousePressed(){
//   noFill();
//   translate(mouseX, mouseY);
//   square(0, 0, 50);
//   circle(0, 0, 50);
//   triangle(-25, -25, 25, -25 ,0 , 25);
// }
