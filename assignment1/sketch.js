function setup() {
  createCanvas(400, 600);
}

function draw() {
  // 벽
  background(50, 30, 20);

  // 테이블
  noStroke();
  fill(150, 72, 35);
  quad(0, 450, 400, 400, 400, 600, 0, 600);

  // 마티니 잔 베이스
  fill(245, 240, 230);
  ellipse(200, 520, 150, 45);

  // 마티니 잔 스템
  quad(190, 340, 210, 340, 210, 530, 190, 530);

  // 마티니 잔 보울
  strokeWeight(3);
  stroke(245, 240, 230);
  line(70, 140, 190, 340);
  line(330, 140, 210, 340);

  // 마티니
  noStroke();
  fill(240, 240, 200, 180);
  quad(100, 170, 300, 170, 210, 320, 190, 320);

  // 올리브
  fill(150, 140, 40);
  push();
  translate(205, 280);
  rotate(0.5);
  ellipse(0, 0, 38, 50);
  pop();

  // 칵테일픽 샤프트
  strokeWeight(3);
  stroke(245, 230, 230);
  line(210, 275, 290, 105);

  // 칵테일픽 헤드
  fill(245, 230, 230);
  ellipse(290, 105, 15, 15);
}