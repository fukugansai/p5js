const l1 = 40;
const l2 = 40;
const l3 = 50;
let p0;
let p1;
let p2;
let p3;
let w1;
let w2;
let w3;
let dw1;
let dw2;
let dw3;
let kar = [];

function setup() {
  w1 = 0.3;
  w2 = -0.3;
  w3 = 0.1;
  dw1 = 0.0;
  dw2 = 0.0;
  dw3 = 0.0;
  p1 = createVector(0, l1);
  p2 = createVector(0, l2);
  p3 = createVector(0, l3);
  p0 = createVector(250, 250);

  // 複数のかつお節を作成する
  for (let j=0; j < 5; j++) {
    for (let i=0; i < 5; i++) {
      let k = createKatsuobushi(50 + 100 * i, 90 + 100 * j);
      kar.push(k);
    }
  }

  // Create a Canvas
  createCanvas(500, 500);
}

function draw() {
  // Set background color  
  background(200);
 
  // Set stroke weight
  strokeWeight(2);

  for (k of kar) {
    draw1Katsuobushi(k);
  }
  // // mの更新
  // const km = 0.01;
  // const kdw = 0.0001;
  // dw1 += -km * sin(w1) - kdw * dw1;    
  // dw2 += -km * sin(w2) - kdw * dw2;
  // dw3 += -km * sin(w3) - kdw * dw3;
  
  // // dwの更新
  // // wの更新
  // w1 += dw1;
  // w2 += dw1 + dw2;
  // w3 += dw1 + dw2 + dw3;

  // // ２つの線分を計算します
  
  // // line using vector
  // // translate(p0.x, p0.y);
  // p1.x = -l1 * sin(w1);
  // p1.y = -l1 * cos(w1);
  // // line(0, 0, p1.x, p1.y);
  // // translate(p1.x, p1.y);
  // p2.x = -l2 * sin(w2);
  // p2.y = -l2 * cos(w2);
  // // line(0, 0, p2.x, p2.y);
  // // translate(p2.x, p2.y);
  // // p3.x = -l3 * sin(w3);
  // // p3.y = -l3 * cos(w3);
  // // line(0, 0, p3.x, p3.y);

  // // ベジェ曲線
  // noFill();
  // stroke(0);
  // beginShape();
  // bezierVertex(p0.x, p0.y); // first point
  // bezierVertex(p0.x + p1.x * 2.0 / 3.0, p0.y + p1.y * 2.0 / 3.0);
  // bezierVertex(p0.x + p1.x + p2.x / 3.0, p0.y + p1.y + p2.y / 3.0);
  // bezierVertex(p0.x + p1.x + p2.x, p0.y + p1.y + p2.y);
  // endShape(); 
  
}

function draw1Katsuobushi(k) {
  //console.log(k);
  k.dw1 += -k.km * sin(k.w1) - k.kdw * k.dw1;    
  k.dw2 += -k.km * sin(k.w2) - k.kdw * k.dw2;
  //k.dw3 += -k.km * sin(k.w3) - k.kdw * k.dw3;
  k.w1 += k.dw1;// - 0.1* k.dw2;
  k.w2 += 1.0*k.dw1 + k.dw2;
  //k.w3 += k.dw1 + 0.5* k.dw2 + 0.5* k.dw3;
  k.p1.x = -k.l1 * sin(k.w1);
  k.p1.y = -k.l1 * cos(k.w1);
  k.p2.x = -k.l2 * sin(k.w2);
  k.p2.y = -k.l2 * cos(k.w2);
  // ベジェ曲線
  noFill();
  stroke(0);
  beginShape();
  bezierVertex(k.p0.x, k.p0.y); // first point
  bezierVertex(k.p0.x + k.p1.x * 2.0 / 3.0, k.p0.y + k.p1.y * 2.0 / 3.0);
  bezierVertex(k.p0.x + k.p1.x + k.p2.x / 3.0, k.p0.y + k.p1.y + k.p2.y / 3.0);
  bezierVertex(k.p0.x + k.p1.x + k.p2.x, k.p0.y + k.p1.y + k.p2.y);
  endShape(); 

}

function createKatsuobushi(x, y) {
  let katsuobushi = {
    w1: random(-0.3, 0.3),
    w2: random(-0.3, 0.3),
    l1: 40,
    l2: 40,
    p0: createVector(x, y),
    p1: createVector(0, 40),
    p2: createVector(0, 40),
    dw1: 0.0,
    dw2: 0.0,
    km: random(0.02, 0.03),
    kdw: 0.0,//random(0.0001, 0.0002),
  };
  return katsuobushi;
}
