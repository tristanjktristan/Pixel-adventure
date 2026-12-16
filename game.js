function setup() {
  createCanvas(600, 400);
}
fuction draw() {
// Sky
background(135, 206, 235);
  // Ground
fill("green");
  rect(0, 350, 600, 50);
  // Player
  fill("red");
  rect(100, 300, 40, 50);
  // Game title
  fill("black");
  textSize(24);
  text("PIXEL ADVENTURE", 20, 35);
}
