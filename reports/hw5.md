# ASSIGNMENT 05 / VISUALIZATION

[원본 PDF 전체 보기 (15쪽)](hw5.pdf)

## Cocktail Recipes!

칵테일 레시피의 재료 비율과 총용량을 원형 그래프로 표현한 데이터 시각화 그래픽.

[작품 실행](../assignment5/) · [포트폴리오](../index.html)

## 1. 데이터와 시각화
9종류의 칵테일 레시피를 엑셀에 입력하여 CSV 데이터로 제작하였다. 각 파일에는 `ingredient`(재료 식별자), `amount`(용량) 열이 있다. 원의 면적은 총용량, 부채꼴의 각도는 재료의 용량 비율을 나타낸다. 동일한 재료는 모든 그래프에서 동일한 RGB 색상을 사용한다.

![전체 데이터 시각화](images/hw5-p01.png)

*전체 데이터 시각화 (기존 보고서 1쪽)*
| 칵테일 | 레시피 데이터 (mL) | 총용량 |
|---|---|---:|
| Aperol Spritz | Prosecco 90, Aperol 60, Soda 30 | 180 |
| Bloody Mary | Vodka 45, Tomato Juice 90, Lemon Juice 15 | 150 |
| Cosmopolitan | Vodka 40, Cointreau 15, Lime Juice 15, Cranberry Juice 30 | 100 |
| Espresso Martini | Vodka 60, Kahlua 15, Espresso 30 | 105 |
| Long Island Iced Tea | White Rum 15, Vodka 15, Gin 15, Cointreau 15, Sweet & Sour Mix 30, Cola 60 | 150 |
| Margarita | Tequila 50, Cointreau 20, Lime Juice 15 | 85 |
| Mojito | White Rum 45, Lime Juice 20, Soda 90 | 155 |
| Piña Colada | White Rum 50, Coconut Cream 30, Pineapple Juice 50 | 130 |
| Tequila Sunrise | Tequila 45, Orange Juice 90, Grenadine 15 | 150 |
## 2. 데이터 구조
`tables` 배열에 CSV 원본 데이터를 저장하고, `cocktails` 객체 배열에 이름, 가니시, 재료, 총용량, 중심 좌표를 저장한다. `recipes`에는 9종의 이름, CSV 파일명, 가니시 종류, 중심 좌표를 지정한다. `ingredientName`과 `ingredientColor` 객체에는 20종의 재료 이름 및 RGB 값이 매핑되어 있다.
## 3. 데이터 로드 및 처리
`preload()`에서 `for...of`와 `loadTable()`을 사용하여 `recipes/`의 CSV를 읽고 헤더를 열 이름으로 인식한다. `setup()`에서는 1300×780 캔버스를 생성하고 이중 반복문으로 `getString()`과 `getNum()`을 사용해 재료 이름과 용량을 가져온다. 양수인 용량을 `ingredients`에 저장하며 `total`과 `maxVolume`을 계산한다.
## 4. 원의 크기와 부채꼴 각도
```javascript
cocktail.r = maxRadius * sqrt(cocktail.total / maxVolume);
let angle = TWO_PI * item.ml / c.total;
```
최대 반지름은 85이며, 총용량 비율의 제곱근을 반지름에 적용하여 원의 **면적**이 총용량에 비례하도록 한다. `drawCocktail(c)`에서는 `-HALF_PI`에서 시작하여 재료별 색상으로 `arc(..., PIE)`를 그리고 `start += angle`로 다음 부채꼴의 시작 각도를 갱신한다. `draw()`에서 짙은 회색 배경과 9개의 그래프, 컬러키를 그린다. 각 원의 아래에 이름과 총용량을 표시한다.
## 5. 컬러키와 가니시
`drawIngredientColor()`는 `for...in`으로 재료별 색상을 순회하여 화면 오른쪽에 원형 색상 표시와 영문 이름을 30픽셀 간격으로 배치한다. `dist(mouseX, mouseY, c.x, c.y) <= c.r`이면 `drawGarnish()`가 실행된다.
| 가니시 | 구현 |
|---|---|
| Lemon / Orange / Lime | `drawCitrus()`로 과일 단면 |
| Mint & Lime | 여러 타원으로 민트 잎과 라임 |
| Cherry | 선과 원으로 줄기와 열매 |
| Coffee | 반복문으로 원두 3개와 홈 |
| Celery | 굵은 선과 타원으로 줄기와 잎 |
| Lemon Twist | `arc()`와 `noFill()`로 레몬 껍질 |
`push()`와 `translate()`로 원 중심을 기준으로 그린 뒤 `pop()`으로 복구한다. `drawCitrus()`는 큰 원과 작은 원, `cos()`·`sin()`을 이용한 45도 간격의 선 8개로 과일 단면을 표현한다.

![마우스 호버에 따른 가니시 표시](images/hw5-p02.png)

*마우스 호버에 따른 가니시 표시 (기존 보고서 2쪽)*
## 6. 조작 방법
원형 그래프에 마우스를 올리면 칵테일별 가니시가 나타난다. P 키를 누르면 `saveCanvas()`를 통해 현재 화면을 `cocktail.jpg`로 저장한다.

---

기존 제출 보고서를 바탕으로 웹 열람용 마크다운으로 재구성하였다.
