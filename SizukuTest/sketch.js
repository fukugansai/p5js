
const W = 377 * 2;
const H = 377 * 2;
let ps = [];
let x = 0;

function setup() {
  // Create a Canvas
  createCanvas(W, H);

  // 複数の雫を作成する
  // for (let i=0; i<4000; i++) {
  //   let p = createVector(2.0*x, 0.2*i);
  //   ps.push(p);
  // }
}

function draw() {
  // Set background color  
  background(0);
  noStroke();
  
  // 描画
  for (let i=0; i<ps.length; i++) {
    circle(ps[i].x, ps[i].y, 5);
  }
  if (ps.length < 10000) {
    _update();
  }
}

// 更新
function _update() {
  // 点を追加
  let p = createVector(2.0*x, 0.0);
  ps.push(p);
  x += 144;
  if (x >= 377) {
    x -= 377;
  }
  // 点の位置を更新
  for (let i=0; i<ps.length; i++) {
    const faix = ps[i].x / W * 5.0 * 2 * PI;
    const faiy = ps[i].y / H * 5.0 * 2 * PI;
    ps[i].y += 0.1 * (1.0+sin(faix)) * sin(faiy) + 0.5;
  }
  // 範囲外の点を削除する
  ps = ps.filter(p => p.y < H - 4);
}

