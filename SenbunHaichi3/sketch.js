const LENGTH = 10.0;
let sar0 = [];
let sar1 = [];
let sarF = null;
let sarT = null;
let q01 = 0; // 0/1を切り替えます。
const W = 500;
const H = 500;

function setup() {
  // Create a Canvas
  createCanvas(W, H);

  // 複数の線分を作成する
  for (let i=0; i<1500; i++) {
    let s = createSenbun();
    sar0.push(s);
    sar1.push(s);
  }
}

function draw() {
  // Set background color  
  background(200);
 
  // Set stroke weight
  strokeWeight(2);

  // 計算の前に表裏フラグにより元先のバッファを設定しておく
  if (q01 == 0) {
    sarF = sar0;
    sarT = sar1;
  }
  else {
    sarF = sar1;
    sarT = sar0;
  }

  // 線分の反発を計算する
  for (let i=0; i<sarF.length; i++) {
    let sF = sarF[i];
    let sT = sarT[i];
    repel1Senbun(sF, sT);
  }
  
  // 線分を描画する
  for (s of sarT) {
    draw1Senbun(s);
  }
  
  // 表裏フラグの切り替え
  if (q01 == 0) {
    q01 = 1;
  }
  else {
    q01 = 0;
  }
}

function repel1Senbun(sF, sT) {
  let r2r1 = createVector(0.0, 0.0);
  let r2r2 = createVector(0.0, 0.0);
  let msF = p5.Vector.add(sF.p1, sF.p2).mult(0.5);
  for (sO of sarF) {
    // まずう、自分自身とは反発しない
    if (sF === sO) continue;
    // 次にい、重なっている者同士は中点同士の強い反発があるとしよう。さうでせうみなさん
    let intersect = segmentsIntersect(sF.p1, sF.p2, sO.p1, sO.p2);
    let msO = p5.Vector.add(sO.p1, sO.p2).mult(0.5);
    if (intersect) {
      let msrf = calcr2r(msF, msO);
      r2r1.add(msrf.mult(5.0));
      r2r2.add(msrf.mult(5.0));
    }
    else {
      // 重なっていない場合のみ普通に反発すると
      let r2rs = calcr2r(sF.p1, sO.p1);
      r2r1.add(r2rs);
      r2rs = calcr2r(sF.p1, sO.p2);
      r2r1.add(r2rs);
      r2rs = calcr2r(sF.p1, msO);
      r2r1.add(r2rs);

      r2rs = calcr2r(sF.p2, sO.p1);
      r2r2.add(r2rs);
      r2rs = calcr2r(sF.p2, sO.p2);
      r2r2.add(r2rs);
      r2rs = calcr2r(sF.p2, msO);
      r2r2.add(r2rs);
    }
  }

  // 移動ベクトルを回転方向に限るように修正
  const dis = p2d(msF);
  r2r1.mult(25.0*dis);
  r2r2.mult(25.0*dis);

  // まずう、平行移動する
  let heikin = p5.Vector.add(r2r1, r2r2).mult(0.5);
  sT.p1.add(heikin);
  sT.p2.add(heikin);
  // 次にい、回転を加える。これが難しい
  let r1 = p5.Vector.sub(r2r1, heikin); // 点１の回転方向。点２の回転方向はこれの真逆
//let r1 = createVector(-0.1, -0.1);
  let m  = p5.Vector.add(sT.p1, sT.p2).mult(0.5); // ２つの点の中点。ここを中心に回転する
  let ll = p5.Vector.sub(sT.p1, sT.p2).mult(0.5); // 中点から点１へのベクトル
  let t = p5.Vector.add(ll, r1); // 移動先
  let theta = atan2(t.y, t.x);
  t.normalize();
  //let tv = createVector(l*cos(theta)*0.5, l*sin(theta)*0.5);
//  const tl = p2l(sT.m);
  const tl = LENGTH;
  let tv = createVector(tl*t.x*0.5, tl*t.y*0.5);
  sT.p1.x = m.x + tv.x;
  sT.p1.y = m.y + tv.y;
  sT.p2.x = m.x - tv.x;
  sT.p2.y = m.y - tv.y;
  sT.m.x = m.x;
  sT.m.y = m.y;
  sT.angle = theta;
}

// ２つの点から距離の２乗分の１を計算する
// ただしこの場合空間が歪んでおってね
// 
function calcr2r(a, b) {
  let dx = a.x-b.x;
  while (dx > W/2) dx -= W;
  while (dx < -W/2) dx += W;
  let dy = a.y-b.y;
  while (dy > H/2) dy -= H;
  while (dy < -H/2) dy += H;
  if (dx < -W / 2 || W/2 < dx || dy < -H / 2 || H/2 < dy) {
    //console.log(`dx=${dx}, dy=${dy}`);
  }
  let d = createVector(dx, dy);
  let dl = d.mag();
  if (dl > 50.0) {
    dl = 10000.0;
  }

  // ここで空間の歪みを加えるというわけさあ
  // aの位置からその歪み係数を計算する
  const dis = p2d(a);
  dl = dl * dis;

  d.normalize();
  // if (0.00001 > dl) {
  //   dl = 0.00001;
  // }
  d.div(dl*dl);
  return d;
}

// 点の位置からその歪み係数を計算する
// これを色々変えることによって色々変わるだろう
function p2d(m) {
  let dis = 1.0;
//  if (m.y > H / 2.0) {
  let dx = m.x - W / 2.0;
  let dy = m.y - H / 2.0;
  if (dx*dx+dy*dy > H*H / 8.0) {
    dis = 0.2;//(0.2 - 2.0) / (H - H / 2.0) * (m.y - H / 2.0) + 2.0;
  }
  else {
    dis = 2.0;//(2.0 - 0.2) / (H / 2.0 - 0.0) * (m.y - 0.0) + 0.2;
  }
  return dis;
}

function draw1Senbun(s) {
  line(s.p1.x, s.p1.y, s.p2.x, s.p2.y);
}

function createSenbun() {
  let m = createVector(random(0.0, 499.0), random(0.0, 499.0));
  let angle = random(0.0, 2.0 * Math.PI);
  let p1 = createp1(m, angle);
  let p2 = createp2(m, angle);
  let senbun = {
    m: m,
    angle: angle,
    p1: p1,
    p2: p2,
  };
  return senbun;
}

// 線分からp1,p2を生成
function createp1(m, angle) 
{
//  const l = p2l(m);
  const l = LENGTH;
  ret = createVector(m.x+l*Math.cos(angle), m.y+l*Math.sin(angle));
  return ret;
};
function createp2(m, angle) 
{
//  const l = p2l(m);
  const l = LENGTH;
  ret = createVector(m.x-l*Math.cos(angle), m.y-l*Math.sin(angle));
  return ret;
};

// 線分の位置からその長さを計算する
// これを色々変えることによって色々変わるだろう
// function p2l(m) {
//   let l = 40.0;
//   if (m.y > H / 2.0) {
//     l = 10.0 + (m.y - H / 2.0) / 10.0;
//   }
//   else {
//     l = 10.0 + (H / 2.0 - m.y) / 10.0;
//   }
//   return l;
// }

function segmentsIntersect(a, b, c, d) {
  // 外積の符号で、点 r が線分 pq のどちら側にあるかを判定
  function orientation(p, q, r) {
    const cross =
      (q.x - p.x) * (r.y - p.y) -
      (q.y - p.y) * (r.x - p.x);

    if (cross > 1.00) return 1;
    if (cross < -1.00) return -1;
    return 0;
  }

  // 点 p が線分 ab の範囲内にあるか（同一直線上の場合に使用）
  function onSegment(a, p, b) {
    return (
      Math.min(a.x, b.x) <= p.x &&
      p.x <= Math.max(a.x, b.x) &&
      Math.min(a.y, b.y) <= p.y &&
      p.y <= Math.max(a.y, b.y)
    );
  }

  const o1 = orientation(a, b, c);
  const o2 = orientation(a, b, d);
  const o3 = orientation(c, d, a);
  const o4 = orientation(c, d, b);

  // 線分が互いの両側にある場合
  if (o1 !== o2 && o3 !== o4) return true;

  // 端点で接する、または同一直線上で重なる場合
  if (o1 === 0 && onSegment(a, c, b)) return true;
  if (o2 === 0 && onSegment(a, d, b)) return true;
  if (o3 === 0 && onSegment(c, a, d)) return true;
  if (o4 === 0 && onSegment(c, b, d)) return true;

  return false;
}

// 使用例
if (false) {
  const intersects = segmentsIntersect(
    { x: 0, y: 0 },
    { x: 4, y: 4 },
    { x: 0, y: 4 },
    { x: 4, y: 0 }
  );
}

//console.log(intersects); // true