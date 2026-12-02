function setup() {
  // Create the canvas
createCanvas(500, 700);
//   canvas.parent("screencotainer");
//   canvas.id("screen");

  // Set width of the lines
  strokeWeight(10);

  // Set color mode to hue-saturation-brightness (HSB)
  colorMode(0);

  // Set screen reader accessible description
  describe('A blank canvas where the user draws by dragging the mouse');
}

function mouseDragged() {
  // Set the color based on the mouse position, and draw a line
  // from the previous position to the current position
  let lineHue = mouseX - mouseY;
  stroke(255);
  line(pmouseX, pmouseY, mouseX, mouseY);
}

function printShirt() {
  document.getElementById("shirt").style.display = "block";
  document.querySelector("canvas"). style.display = "none";
  document.getElementById("design").src = document.querySelector("canvas").toDataURL();
  document.getElementById("print").style.display = "none";
}

function resetDrawing() {
  clear();
   document.getElementById("shirt").style.display = "none";
   document.querySelector("canvas").style.display = "block";
   document.getElementById("print").style.display = "block";
}