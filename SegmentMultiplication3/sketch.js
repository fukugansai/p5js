let l = 40.0;
let sar0 = [];
let sar1 = [];
let sarF = null;
let sarT = null;
let q01 = 0; // 0/1を切り替えます。
const W = 500;
const H = 500;
const DA = 0.1;
let tray = 200;
const GS = 0.0;

function setup() {
  // Create a Canvas
  createCanvas(W, H);

  // 最初はひとつのかつお節を作成する
  let s = createSenbun();
  sar0.push(s);
  sar1.push(s);

  background(0);
}

function draw() {
  // Set background color  
  //background(0);
 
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

  // 線分の成長を計算する
  if (sarF.length <= 128 && l < 50.0) {
    l = l + GS;
    for (let i=0; i<sarF.length; i++) {
      growSegment(i);
    }
  }

  // 線分の増殖を計算する
  if (l >= 40.0 && sarF.length <= 16) {
    // 線分を倍増させる（元と先の両方をね）
    l = 20.0;
    let length = sarF.length;
    for (let i=0; i<length; i++) {
      let sF = sarF[i];
      let sT = sarT[i];
      // 元の線分を分裂させる
      // まず新しい線分を作って
      let nm = p5.Vector.add(sF.m, sF.p2).mult(0.5);
      let nangle = sF.angle + DA;
      const lm = l-GS;
      let np1 = createVector(nm.x - lm * cos(nangle), nm.y - lm * sin(nangle));
      let np2 = createVector(nm.x + lm * cos(nangle), nm.y + lm * sin(nangle));
      let nsenbun = {
        angle: nangle,
        p1: np1,
        p2: np2,
        m: nm,
      };
      // 配列に追加する
      sarF.push(nsenbun);
      let nsenbun2 = {
        angle: nangle,
        p1: nsenbun.p1.copy(),
        p2: nsenbun.p2.copy(),
        m: nsenbun.m.copy(),
      };
      sarT.push(nsenbun2);
      // 元の線分を短くする
      sF.angle = sF.angle - DA;
      sF.m.x = (sF.p1.x + sF.m.x) * 0.5;
      sF.m.y = (sF.p1.y + sF.m.y) * 0.5;
      sF.p1.x = sF.m.x - lm * cos(sF.angle);
      sF.p1.y = sF.m.y - lm * sin(sF.angle);
      sF.p2.x = sF.m.x + lm * cos(sF.angle);
      sF.p2.y = sF.m.y + lm * sin(sF.angle);
      sT.angle = sF.angle;
      sT.m.x = sF.m.x;
      sT.m.y = sF.m.y;
      sT.p1.x = sF.p1.x;
      sT.p1.y = sF.p1.y;
      sT.p2.x = sF.p2.x;
      sT.p2.y = sF.p2.y;
    }
  }

  // 線分の反発を計算する
  for (let i=0; i<sarF.length; i++) {
    let sF = sarF[i];
    let sT = sarT[i];
    repel1Senbun(sF, sT);
  }
  
  // 線分を描画する
  noStroke();
  fill(0,0,128, 2);
  rect(0,0,W,H);
  if (sar0.length != sar1.length) {
    console.log("something wonderful has happened");
  }
  translate(0, tray);
  for (s of sarT) {
    draw1Senbun(s);
  }
  tray = tray - 0.1;
  // stroke(64, 64, 64);
  // for (s of sar0) {
  //   let sd = {
  //     angle: s.angle,
  //     p1: s.p1.copy(),
  //     p2: s.p2.copy(),
  //     m: s.m.copy(),
  //   };
  //   sd.p1.x = sd.p1.x + 2.0;
  //   sd.p1.y = sd.p1.y + 2.0;
  //   sd.p2.x = sd.p2.x + 2.0;
  //   sd.p2.y = sd.p2.y + 2.0;
  //   draw1Senbun(sd);
  // }
  
  // 表裏フラグの切り替え
  if (q01 == 0) {
    q01 = 1;
  }
  else {
    q01 = 0;
  }
}

function growSegment(i) {
  sarF[i].p1.x = sarF[i].m.x - 0.5 * l * Math.cos(sarF[i].angle);
  sarF[i].p1.y = sarF[i].m.y - 0.5 * l * Math.sin(sarF[i].angle);
  sarF[i].p2.x = sarF[i].m.x + 0.5 * l * Math.cos(sarF[i].angle);
  sarF[i].p2.y = sarF[i].m.y + 0.5 * l * Math.sin(sarF[i].angle);
}

function repel1Senbun(sF, sT) {
  let r2r1 = createVector(0.0, 0.0);
  let r2r2 = createVector(0.0, 0.0);
  for (sO of sarF) {
    // まずう、自分自身とは反発しない
    if (sF === sO) continue;
    // 次にい、重なっている者同士は中点同士の強い反発があるとしよう。さうでせうみなさん
    let intersect = segmentsIntersect(sF.p1, sF.p2, sO.p1, sO.p2);
    let msO = p5.Vector.add(sO.p1, sO.p2).mult(0.5);
    if (intersect) {
      let msF = p5.Vector.add(sF.p1, sF.p2).mult(0.5);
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
  r2r1.mult(50.0);
  r2r2.mult(50.0);

  // まずう、平行移動する
  let heikin = p5.Vector.add(r2r1, r2r2).mult(0.5);
  // sT.p1.add(heikin);
  // sT.p2.add(heikin);
  sT.p1.x = sF.p1.x + heikin.x;
  sT.p1.y = sF.p1.y + heikin.y;
  sT.p2.x = sF.p2.x + heikin.x;
  sT.p2.y = sF.p2.y + heikin.y;
  // 次にい、回転を加える。これが難しい
  let r1 = p5.Vector.sub(r2r1, heikin); // 点１の回転方向。点２の回転方向はこれの真逆
//let r1 = createVector(-0.1, -0.1);
  let m = p5.Vector.add(sT.p1, sT.p2).mult(0.5); // ２つの点の中点。ここを中心に回転する
  let ll = p5.Vector.sub(sT.p1, sT.p2).mult(0.5); // 中点から点１へのベクトル
  let t = p5.Vector.add(ll, r1); // 移動先
  let theta = atan2(t.y, t.x);
  t.normalize();
  //let tv = createVector(l*cos(theta)*0.5, l*sin(theta)*0.5);
  let tv = createVector(l*t.x*0.5, l*t.y*0.5);
  sT.p1.x = m.x + tv.x;
  sT.p1.y = m.y + tv.y;
  sT.p2.x = m.x - tv.x;
  sT.p2.y = m.y - tv.y;

  // 角度も更新する
  sT.angle = theta;

  // 中点座標も更新する
  sT.m.x = m.x;
  sT.m.y = m.y;

  // sT.p1.x = sT.p1.x + r1.x;
  // sT.p1.y = sT.p1.y + r1.y;
  // sT.p2.x = sT.p2.x - r1.x;
  // sT.p2.y = sT.p2.y - r1.y;
}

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
  d.normalize();
  // if (0.00001 > dl) {
  //   dl = 0.00001;
  // }
  d.div(dl*dl);
  return d;
}

function draw1Senbun(s) {
  stroke(128, 0, 255);
  line(s.p1.x, s.p1.y, s.p2.x, s.p2.y);
  noStroke();
  fill(255, 0, 255);
  circle(s.p1.x, s.p1.y, 5);
  circle(s.p2.x, s.p2.y, 5);
}

function createSenbun() {
  let p1 = createVector(random(0.0, 499.0), random(0.0, 499.0));
  let angle1 = random(0.0, 2.0 * Math.PI);
  let p2 = createVector(p1.x+l*Math.cos(angle1), p1.y+l*Math.sin(angle1));
  let m = createVector((p1.x+p2.x)*0.5, (p1.y+p2.y)*0.5);
  let senbun = {
    angle: 0.0,
    p1: createVector(W / 2.0 - 10.0, H / 2.0),
    p2: createVector(W / 2.0 + 10.0, H / 2.0),
    m: createVector(W / 2.0 + 5.0 , H / 2.0),
  };
  return senbun;
}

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