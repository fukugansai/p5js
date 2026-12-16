let img;

// function preload() {
// }

async function setup() {
  img = await loadImage('assets/ishigaki.png');
  createCanvas(400, 400);
  img.loadPixels();
  for (let i = 0; i < img.pixels.length; i += 4) {
    // 赤チャンネルを強調する例
    img.pixels[i] = min(255, img.pixels[i] + 40);
  }
  img.updatePixels();
}

function draw() {
  background(220);
  image(img, 0, 0, width, height);
}
