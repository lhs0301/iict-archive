// Frozen Daiquiri Maker!

// 폰트(Orbitron)
function preload(){
  fontObt = loadFont('assets/font/Orbitron-Regular.ttf');
}

// 과일(종류)
// 0 = 없음, 1 = Strawberry, 2 = Mango, 3 = Peach
let fruitType = 0;

// 상태
let isBlended = false;
let cocktailReady = false;

// 기본 술 색
let drinkR = 225;
let drinkG = 225;
let drinkB = 215;

// 기본 배경
function setup() {
  createCanvas(700, 600);
  textFont(fontObt);
}

function draw() {
  // 벽
  background(50, 30, 20);
  // 테이블
  fill(150, 80, 40);
  rect(0, 400, 700, 200);
  // 제목
  fill(255);
  textAlign(CENTER);
  textSize(25);
  text("Frozen Daiquiri Maker!", 350, 50);

  // 잔
  // 베이스
  fill(245, 240, 230);
  ellipse(160, 475, 130, 35);
  // 스템
  rect(150, 325, 20, 150);
  // 림
  stroke(245, 240, 230);
  strokeWeight(3);
  line(60, 160, 150, 325);
  line(260, 160, 170, 325);

  // 완성된 칵테일
  if (cocktailReady == true) {
    noStroke();
    fill(drinkR, drinkG, drinkB);
    quad(90, 200, 230, 200, 170, 310, 150, 310);
  }

  // 블렌더 뚜껑
  stroke(30);
  strokeWeight(3);
  fill(45);
  rect(315, 115, 155, 30, 8);
  // 블렌더 뚜껑 손잡이
  fill(30);
  rect(365, 105, 55, 12, 5);
  // 블렌더 베이스
  fill(45);
  rect(315, 340, 155, 115, 12);
  // 베이스 위쪽
  fill(65);
  rect(315, 340, 155, 14, 6);

  // 블렌더 mouseover
  let blenderOver = mouseX > 310 && mouseX < 480 && mouseY > 115 && mouseY < 445;

  // 블렌딩 전 mouseover
  stroke(70);
  strokeWeight(4);
  if (blenderOver == true && isBlended == true) {
    fill(240, 240, 240);
  }
  else {
    fill(200, 200, 215);
  }
  quad(325, 135, 460, 135, 450, 350, 335, 350);

  // 블렌딩 후 mouseover
  if (blenderOver == true && isBlended == true && cocktailReady == false) {
    fill(0);
    noStroke();
    textAlign(CENTER);
    textSize(14);
    text("POUR!", 392.5, 205);
  }

  // 술
  noStroke();
  fill(drinkR, drinkG, drinkB);
  quad(335, 235, 450, 235, 445, 330, 340, 330);
  
  // 과일 조각
  if (fruitType != 0 && isBlended == false) {
    if (fruitType == 1) {
      fill(220, 45, 60);
    }
    else if (fruitType == 2) {
      fill(245, 185, 45);
    }
    else if (fruitType == 3) {
      fill(245, 155, 140);
    }
    noStroke();
    circle(430, 255, 16);
    circle(370, 305, 17);
    circle(360, 265, 18);
    circle(420, 310, 19);
    circle(400, 275, 20);
  }

  // Blend 버튼
  let buttonOver = mouseX > 345 && mouseX < 445 && mouseY > 470 && mouseY < 515;
  stroke(35);
  strokeWeight(3);
  if (isBlended == true) {
    fill(65, 150, 85);
  }
  else if (buttonOver == true) {
    fill(245, 95, 70);
  }
  else {
    fill(190, 60, 50);
  }
  rect(345, 470, 100, 45, 10);

  // Blend 버튼 글씨
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  if (isBlended == true) {
    text("DONE!", 395, 490);
  }
  else {
    text("BLEND", 395, 490);
  }
  
  // 과일 mouseover
  let strawberryOver = dist(mouseX, mouseY, 590, 180) < 35;
  let mangoOver = dist(mouseX, mouseY, 590, 300) < 35;
  let peachOver = dist(mouseX, mouseY, 590, 420) < 35;
  
  // 과일 mouseover 후광
  noStroke();
  if (strawberryOver == true) {
    fill(255, 255, 255, 70);
    circle(590, 175, 80);
  }
  if (mangoOver == true) {
    fill(255, 255, 255, 70);
    circle(590, 300, 80);
  }
  if (peachOver == true) {
    fill(255, 255, 255, 70);
    circle(590, 420, 80);
  }

  // 과일 선택 표시
  noFill();
  stroke(255);
  strokeWeight(2);
  if (fruitType == 1) {
    circle(590, 175, 72);
  }
  if (fruitType == 2) {
    circle(590, 300, 72);
  }
  if (fruitType == 3) {
    circle(590, 420, 72);
  }

  // 딸기
  noStroke();
  fill(220, 45, 60);
  // 몸통
  triangle(560, 165, 620, 165, 590, 210);
  // 윗부분
  ellipse(590, 165, 59, 30);
  // 딸기 꼭지
  fill(65, 145, 65);
  circle(590, 150, 15);
  circle(580, 153, 12);
  circle(600, 153, 12);
  // 딸기 씨
  fill(255, 220, 120);
  circle(580, 180, 3);
  circle(600, 180, 3);
  circle(590, 190, 3);

  // 망고
  noStroke();
  fill(245, 185, 45);
  ellipse(590, 300, 45, 60);
  // 망고 잎
  fill(70, 145, 70);
  ellipse(600, 270, 25, 9);

  // 복숭아
  noStroke();
  fill(245, 155, 140);
  circle(581, 420, 41);
  circle(599, 420, 41);
  ellipse(590, 427, 39, 42);
  // 복숭아 잎
  fill(70, 145, 70);
  ellipse(595, 400, 25, 9);

  // 과일 이름
  fill(255);
  noStroke();
  textAlign(CENTER);
  textSize(10);
  text("STRAWBERRY", 590, 230);
  text("MANGO", 590, 350);
  text("PEACH", 590, 470);
}

// 클릭
function mousePressed() {
  // 과일 선택
  if (isBlended == false) {
    if (
      dist(mouseX, mouseY, 590, 180) < 30
    ) {
      fruitType = 1;
    }
    else if (
      dist(mouseX, mouseY, 590, 300) < 30
    ) {
      fruitType = 2;
    }
    else if (
      dist(mouseX, mouseY, 590, 420) < 30
    ) {
      fruitType = 3;
    }
  }

  // BLEND 버튼 클릭
  if (mouseX > 345 && mouseX < 445 && mouseY > 470 && mouseY < 515 && fruitType != 0) {
    isBlended = true;
    if (fruitType == 1) {
      drinkR = 230;
      drinkG = 75;
      drinkB = 90;
    }
    else if (fruitType == 2) {
      drinkR = 245;
      drinkG = 185;
      drinkB = 55;
    }
    else if (fruitType == 3) {
      drinkR = 245;
      drinkG = 155;
      drinkB = 140;
    }
  }

  // 블렌더 클릭
  if (mouseX > 310 && mouseX < 480 && mouseY > 115 && mouseY < 445 && isBlended == true) {
    cocktailReady = true;
  }
}

function keyPressed() {
  // 초기화
  if (key == 'r' || key == 'R') {
    fruitType = 0;
    isBlended = false;
    cocktailReady = false;
    drinkR = 225;
    drinkG = 225;
    drinkB = 215;
  }

  // 사진촬영
  if (key == 'p' || key == 'P') {
    saveCanvas('cocktail', 'jpg');
  }
}