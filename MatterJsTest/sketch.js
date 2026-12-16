// module aliases
let Engine = Matter.Engine,
    // Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;

let engine;
//let world;
let boxes = [];
let ground;

function setup() {
  // Create a Canvas
  createCanvas(400, 400);

  // create an engine
  engine = Engine.create();
  //world = engine.world;

  // 地面を追加する
  let mode = {isStatic: true};
  ground = Bodies.rectangle(200, height, width, 10, mode);
  Composite.add(engine.world, ground);

  // create a box
  //box1 = new Box(100, 100, 80, 80);

  // create runner
  let runner = Runner.create();

  // run the engine
  Runner.run(runner, engine);

}

function mouseDragged() {
  boxes.push(new Box(mouseX, mouseY, 20, 20));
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
}
