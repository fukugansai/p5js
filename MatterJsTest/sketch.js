// module aliases
let Engine = Matter.Engine,
    // Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;

let engine;
let boxes = [];
let ground;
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
  // Create a Canvas
  createCanvas(400, 400);
  // iOS向けセンサ許可
  // if (
  //   typeof(DeviceOrientationEvent) !== 'undefined' &&
  //   typeof(DeviceOrientationEvent.requestPermission) === 'function'
  // ) {
  //   let permissionButton = createButton('センサを許可する');
  //   permissionButton.center();
  //   permissionButton.mousePressed(() => {
  //     DeviceOrientationEvent.requestPermission().then(response => {
  //       if (response === 'granted') {
  //         permissionButton.remove();
  //       }
  //     }).catch(console.error);
  //   });
  // }
  if (!hasSensorPermission){
    begPermission();
  }

  // create an engine
  engine = Engine.create();
  engine.gravity.y = -1.0;

  // 地面を追加する
  let mode = {isStatic: true};
  rectMode(CENTER);
  groundb = Bodies.rectangle(width/2, height-25, width, 50, mode);
  Composite.add(engine.world, groundb);
  groundl = Bodies.rectangle(25, height/2, 50, height, mode);
  Composite.add(engine.world, groundl);
  groundr = Bodies.rectangle(width-25, height/2, 50, height, mode);
  Composite.add(engine.world, groundr);
  groundt = Bodies.rectangle(width/2, 25, width, 50, mode);
  Composite.add(engine.world, groundt);

  // create a boxes
  //box1 = new Box(100, 100, 80, 80);
  for (let i=0; i<100; i++) {
    boxes.push(new Box(random(150, 250), 370, 10, 10));
  }

  // create runner
  let runner = Runner.create();

  // run the engine
  Runner.run(runner, engine);

}

function mouseDragged() {
  //boxes.push(new Box(mouseX, mouseY, 10, 10));
  const dx = -(width / 2.0 - mouseX) / width;
  const dy = -(height / 2.0 - mouseY) / height;
  engine.gravity.x = dx;
  engine.gravity.y = dy;
}

function draw() {
  // Set background color  
  background(51);

  // draw the box
  for (let i=0; i<boxes.length; i++) {
    boxes[i].show();
  }

  noStroke();
  fill(170);
  rectMode(CENTER);
  rect(200, height, width, 10);
  text("rotationX = " + rotationX, 10, 120);
}
