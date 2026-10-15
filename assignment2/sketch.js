// Cocktail Generator!

// 벽(색)
let wallR = 50;
let wallG = 30;
let wallB = 20;

// 테이블(색)
let tableR = 150;
let tableG = 72;
let tableB = 35;

// 잔(종류)
// 1 = Collins, 2 = Pilsner, 3 = Martini, 4 = Champagne, 5 = Hurricane
let glassType;

// 칵테일(색)
let drinkR;
let drinkG;
let drinkB;

// 가니시(종류)
// 1 = Lime, 2 = Lemon, 3 = Orange
let fruitType;

// 시작화면
let showGlass = false;
let showDrink = false;
let showGarnish = false;

// 기본 배경
function setup() {
  createCanvas(400, 600);
}

// 기본 설정
function draw() {

  // 배경 기본 설정
  background(wallR, wallG, wallB);
  noStroke();
  fill(tableR, tableG, tableB);
  quad(0, 450, 400, 400, 400, 600, 0, 600);

  // 잔 & 음료 기본 설정
  if (showGlass == true) {
    // 콜린스 잔
    if (glassType == 1) {
      if (showDrink == true) {
        noStroke();
        fill(drinkR, drinkG, drinkB, 190);
        quad(150, 190, 250, 190, 250, 510, 150, 510);
      }
      noFill();
      stroke(245, 240, 230);
      strokeWeight(4);
      line(145, 140, 145, 520);
      line(255, 140, 255, 520);
      line(145, 520, 255, 520);
    }
    // 필스너 잔
    if (glassType == 2) {
      if (showDrink == true) {
        noStroke();
        fill(drinkR, drinkG, drinkB, 190);
        quad(130, 190, 270, 190, 235, 510, 165, 510);
      }
      noFill();
      stroke(245, 240, 230);
      strokeWeight(4);
      line(115, 140, 160, 520);
      line(285, 140, 240, 520);
      line(160, 520, 240, 520);
    }    
    // 마티니 잔
    if (glassType == 3) {
      if (showDrink == true) {
        noStroke();
        fill(drinkR, drinkG, drinkB, 190);
        quad(100, 170, 300, 170, 210, 320, 190, 320);
      }
      // 베이스
      fill(245, 240, 230);
      ellipse(200, 520, 150, 45);
      // 스템
      noStroke();
      quad(190, 340, 210, 340, 210, 520, 190, 520);
      // 림
      strokeWeight(3);
      stroke(245, 240, 230);
      line(70, 140, 190, 340);
      line(330, 140, 210, 340);
    }
    // 샴페인 잔
    if (glassType == 4) {
      if (showDrink == true) {
        noStroke();
        fill(drinkR, drinkG, drinkB, 190);
        quad(165, 170, 235, 170, 210, 370, 190, 370);
      }
      // 베이스
      fill(245, 240, 230);
      ellipse(200, 510, 100, 25);
      // 스템
      noStroke();
      rect(195, 390, 10, 110);
      // 림
      stroke(245, 240, 230);
      strokeWeight(4);
      line(155, 130, 185, 390);
      line(245, 130, 215, 390);
      line(185, 390, 215, 390);
    }
    // 허리케인 잔
    if (glassType == 5) {
      if (showDrink == true) {
        noStroke();
        fill(drinkR, drinkG, drinkB, 190);
        quad(140, 180, 260, 180, 215, 400, 185, 400);
      }
      // 베이스
      fill(245, 240, 230);
      ellipse(200, 510, 120, 30);
      // 스템
      noStroke();
      rect(195, 410, 10, 90);
      // 림
      stroke(245, 240, 230);
      strokeWeight(4);
      line(125, 140, 180, 410);
      line(275, 140, 220, 410);
      line(180, 410, 220, 410);
    }

    // 가니시 기본설정
    if (showGarnish == true) {
      noStroke();
      // 라임
      if (fruitType == 1) {
        fill(100, 190, 70);
      }
      // 레몬
      if (fruitType == 2) {
        fill(245, 220, 60);
      }
      // 오렌지
      if (fruitType == 3) {
        fill(245, 140, 40);
      }
      // 웨지
      if (glassType == 1) {
        triangle(200, 135, 265, 150, 220, 200);
      }
      if (glassType == 2) {
        triangle(220, 135, 290, 150, 240, 200);
      }
      if (glassType == 3) {
        triangle(250, 135, 320, 150, 270, 200);
      }
      if (glassType == 4) {
        triangle(190, 125, 250, 140, 210, 185);
      }
      if (glassType == 5) {
        triangle(210, 135, 280, 150, 230, 200);
      }
    }
  }
}

function keyPressed() {
// 벽
  if (key == 'w' || key == 'W') {
    wallR = random(256);
    wallG = random(256);
    wallB = random(256);
  }
// 테이블
  if (key == 't' || key == 'T') {
    tableR = random(256);
    tableG = random(256);
    tableB = random(256);
  }
// 잔
  if (key == 'g' || key == 'G') {
    showGlass = true;
    showDrink = false;
    showGarnish = false;
    glassType = int(random(1, 6));
  }
// 음료
  if (key == 'd' || key == 'D') {
    if (showGlass == true) {
      showDrink = true;
      showGarnish = false;
      drinkR = random(80, 256);
      drinkG = random(80, 256);
      drinkB = random(80, 256);
    }
  }
// 가니시
  if (key == 'f' || key == 'F') {
    if (showDrink == true) {
      showGarnish = true;
      fruitType = int(random(1, 4));
    }
  }
// 사진촬영
  if (key == 'p' || key == 'P') {
    saveCanvas('cocktail', 'jpg');
  }
}

// 재시작
function mousePressed() {
  wallR = 50;
  wallG = 30;
  wallB = 20;
  tableR = 150;
  tableG = 72;
  tableB = 35;
  showGlass = false;
  showDrink = false;
  showGarnish = false;
}