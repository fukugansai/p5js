// 加速度センサテストプログラム

// iOSでは最初に画面をタッチする必要あり・タッチすると初回時のみ「"editor.p5.js" が "動作と方向" へのアクセスを求めています」と表示されるので「許可」を選択

// Androidでは最初から利用可能

// 下記URLにおけるコードを利用
// https://github.com/processing/p5.js/issues/4750

let hasSensorPermission = !(DeviceOrientationEvent.requestPermission || DeviceMotionEvent.requestPermission);

function begPermission(){
  if (DeviceOrientationEvent.requestPermission){
    DeviceOrientationEvent.requestPermission()
    .then(response => {
      if (response == 'granted') {
        if (DeviceMotionEvent.requestPermission){
          DeviceMotionEvent.requestPermission()
          .then(response => {
            if (response == 'granted') {
              hasSensorPermission = true;
            }
          })
          .catch(alert)
        }
      }
    })
    .catch(alert)
  }
}

function touchEnded() {
  if (!hasSensorPermission){
    begPermission();
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  fill(0);
  frameRate(5);
}

function draw() {
  background(255);
  strokeWeight(0);
  textSize(28);
  fill(0, 102, 153); 
  text("accelerationX = " + accelerationX, 10, 30);
  text("accelerationY = " + accelerationY, 10, 60); 
  text("accelerationZ = " + accelerationZ, 10, 90); 
  text("rotationX = " + rotationX, 10, 120);
  text("rotationY = " + rotationY, 10, 150); 
  text("rotationZ = " + rotationZ, 10, 180); 
}
