// 배열 및 변수
let tables = [];
let cocktails = [];
let maxVolume = 0;
const maxRadius = 85;

// 칵테일 레시피 배열
const recipes = [
  {name: "APEROL SPRITZ", file: "apreolspritz_recipe.csv", garnish: "orange", x: 170, y: 135},
  {name: "BLOODY MARY", file: "bloodymary_recipe.csv", garnish: "celery", x: 455, y: 135},
  {name: "COSMOPOLITAN", file: "cosmopolitan_recipe.csv", garnish: "lemon_twist", x: 740, y: 135},
  {name: "ESPRESSO MARTINI", file: "espressomartini_recipe.csv", garnish: "coffee", x: 170, y: 365},
  {name: "LONG ISLAND ICED TEA", file: "longislandicedtea_recipe.csv", garnish: "lemon", x: 455, y: 365},
  {name: "MARGARITA", file: "margarita_recipe.csv", garnish: "lime", x: 740, y: 365},
  {name: "MOJITO", file: "mojito_recipe.csv", garnish: "mint_lime", x: 170, y: 595},
  {name: "PIÑA COLADA", file: "pinacolada_recipe.csv", garnish: "cherry", x: 455, y: 595},
  {name: "TEQUILA SUNRISE", file: "tequilasunrise_recipe.csv", garnish: "orange", x: 740, y: 595}
];

// 재료 이름
const ingredientName = {
  aperol: "Aperol",
  cola: "Cola",
  coconut_cream: "Coconut Cream",
  cointreau: "Cointreau",
  cranberry_juice: "Cranberry Juice",
  espresso: "Espresso",
  gin: "Gin",
  grenadine: "Grenadine",
  kahlua: "Kahlua",
  lemon_juice: "Lemon Juice",
  lime_juice: "Lime Juice",
  orange_juice: "Orange Juice",
  pinapple_juice: "Pineapple Juice",
  prosecco: "Prosecco",
  soda: "Soda",
  sweet_sour_mix: "Sweet & Sour Mix",
  tequila: "Tequila",
  tomato_juice: "Tomato Juice",
  vodca: "Vodka",
  white_rum: "White Rum"
};

// 재료 색상
const ingredientColor = {
  aperol: [245, 100, 65],
  cola: [150, 95, 80],
  coconut_cream: [255, 235, 200],
  cointreau: [240, 160, 90],
  cranberry_juice: [195, 90, 160],
  espresso: [95, 60, 45],
  gin: [110, 190, 165],
  grenadine: [200, 65, 100],
  kahlua: [120, 85, 100],
  lemon_juice: [240, 230, 105],
  lime_juice: [160, 215, 110],
  orange_juice: [245, 140, 55],
  pinapple_juice: [240, 195, 80],
  prosecco: [200, 220, 145],
  soda: [110, 200, 220],
  sweet_sour_mix: [225, 215, 110],
  tequila: [220, 185, 120],
  tomato_juice: [225, 90, 95],
  vodca: [165, 195, 230],
  white_rum: [220, 230, 245]
};

// 레시피 CSV 파일 불러오기
function preload() {
  for (let recipe of recipes) {
    tables.push(loadTable("recipes/" + recipe.file, "csv", "header"));
  }
}

// 기본 설정
function setup() {
  let canvas = createCanvas(1300, 780);

  // 칵테일 배열에 CSV 데이터 저장
  for (let i = 0; i < recipes.length; i++) {
    let ingredients = [];
    let total = 0;
    for (let j = 0; j < tables[i].getRowCount(); j++) {
      let id = tables[i].getString(j, "ingredient").trim();
      let amount = tables[i].getNum(j, "amount");
      if (amount > 0) {
        ingredients.push({id: id, ml: amount});
        total += amount;
      }
    }

    cocktails.push({
      name: recipes[i].name,
      garnish: recipes[i].garnish,
      ingredients: ingredients,
      total: total,
      x: recipes[i].x,
      y: recipes[i].y
    });

    if (total > maxVolume) {
      maxVolume = total;
    }
  }

  // 칵테일 용량에 맞는 원 크기 지정
  for (let cocktail of cocktails) {
    cocktail.r = maxRadius * sqrt(cocktail.total / maxVolume);
  }
}

// 기본 화면
function draw() {
  background(50);
  for (let cocktail of cocktails) {
    drawCocktail(cocktail);
  }
  drawIngredientColor();
}

// 칵테일 원형 그래프
function drawCocktail(c) {
  let start = -HALF_PI;
  for (let item of c.ingredients) {
    let rgb = ingredientColor[item.id];
    fill(rgb[0], rgb[1], rgb[2]);
    stroke(0);
    strokeWeight(1);
    let angle = TWO_PI * item.ml / c.total;
    arc(c.x, c.y, c.r*2, c.r*2, start, start + angle, PIE);
    start += angle;
  }

  // 마우스 호버(가니시 등장)
  if (dist(mouseX, mouseY, c.x, c.y) <= c.r) {
    drawGarnish(c.garnish, c.x, c.y);
  }

  // 칵테일 이름
  noStroke();
  fill(255);
  textSize(15);
  textStyle(BOLD);
  text(c.name, c.x, c.y + c.r + 25);

  // 칵테일 총용량
  textStyle(NORMAL);
  textSize(15);
  text(c.total + " mL", c.x, c.y + c.r + 45);
}

// 재료 컬러 키
function drawIngredientColor() {
  noStroke();
  fill(255);
  textAlign(LEFT, CENTER);
  textStyle(BOLD);
  textSize(25);
  text("Ingredient", 1020, 65);
  textStyle(NORMAL);
  textSize(15);

  let i = 0;
  for (let id in ingredientColor) {
    let rgb = ingredientColor[id];
    let y = 110 + i * 30;
    // 재료 색상
    fill(rgb[0], rgb[1], rgb[2]);
    circle(1030, y, 15);
    // 재료 이름
    fill(255);
    text(ingredientName[id], 1050, y);
    i++;
  }
  textAlign(CENTER, CENTER);
}

// 가니시
function drawGarnish(type, x, y) {
  push();
  translate(x, y);
  noStroke();

  if (type === "lemon") {
    //레몬(롱아일랜드 아이스티)
    drawCitrus(0, 0, 240, 220, 75);

  } else if (type === "orange") {
    //오렌지(데킬라 선라이즈, 아페롤 스프리츠)
    drawCitrus(0, 0, 245, 145, 45);

  } else if (type === "lime") {
    //라임(마가리타)
    drawCitrus(0, 0, 160, 215, 110);

  } else if (type === "mint_lime"){
    // 민트 + 라임(모히또)
    noStroke();
    fill(95, 195, 115);
    ellipse(-40, -35, 20, 10);
    ellipse(15, -45, 15, 25);
    ellipse(45, -20, 25, 10);
    ellipse(-50, 10, 20, 15);
    ellipse(-20, 35, 15, 25);
    ellipse(25, 30, 25, 15);
    ellipse(-5, -10, 20, 15);
    drawCitrus(0, 0, 160, 215, 110);

  } else if (type === "cherry") {
    //체리(피나콜라다)
    stroke(95, 165, 85);
    strokeWeight(3);
    line(0, 0, 10, -25);
    noStroke();
    fill(185, 40, 65);
    circle(0, 5, 25);

  } else if (type === "coffee") {
    //커피 원두(에스프레소 마티니)
    for (let i = 0; i < 3; i++) {
      let bx = -20 + i * 20;
      fill(145, 95, 65);
      ellipse(bx, 0, 15, 25);
      stroke(65, 40, 25);
      strokeWeight(2);
      line(bx, -10, bx, 10);
      noStroke();
    }

  } else if (type === "celery") {
    //셀러리(블러디메리)
    stroke(115, 180, 85);
    strokeWeight(10);
    line(0, 30, 0, -30);
    noStroke();
    fill(160, 215, 110);
    ellipse(-10, -30, 20, 15);
    ellipse(10, -35, 20, 15);
    ellipse(0, -45, 15, 20);

  } else if (type === "lemon_twist") {
    //레몬 트위스트(코스모폴리탄)
    noFill();
    stroke(245, 210, 75);
    strokeWeight(5);
    arc(0, 0, 40, 30, 0, PI);
  }
  pop();
}

// 시트러스(라임, 레몬, 오렌지) 함수
function drawCitrus(x, y, r, g, b) {
  // 껍질
  fill(r, g, b);
  circle(x, y, 50);
  // 속
  fill(255, 245, 185);
  circle(x, y, 40);
  // 단면
  stroke(r, g, b);
  strokeWeight(2);
  for (let i = 0; i < 8; i++) {
    let angle = TWO_PI * i / 8;
    line(x, y, x + cos(angle) * 15, y + sin(angle) * 15);
  }
}

// 사진촬영
function keyPressed() {
  if (key == 'p' || key == 'P') {
    saveCanvas('cocktail', 'jpg');
  }
}