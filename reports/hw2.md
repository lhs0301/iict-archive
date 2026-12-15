# Assignment 2 — Random

[원본 PDF 전체 보기 (13쪽)](hw2.pdf)

## Cocktail Generator!

키보드 입력에 따라 잔, 음료, 가니시와 배경이 무작위로 변화하는 생성형 그래픽.

[작품 실행](../assignment2/) · [포트폴리오](../index.html)

## 1. 작품 소개
잔과 음료, 가니시, 배경을 무작위로 조합하여 다양한 칵테일 이미지를 생성한다.

![다양한 랜덤 생성 결과](images/hw2-p01.png)

*다양한 랜덤 생성 결과 (기존 보고서 1쪽)*
## 2. 변수와 배경
벽과 테이블의 RGB 값은 각각 `wallR/G/B`, `tableR/G/B`로 관리한다. 기본 색상은 (50, 30, 20), (150, 72, 35)이다. `createCanvas(400, 600)`으로 캔버스를 만들고 `quad()`로 사다리꼴 테이블을 그린다.
`glassType`은 잔의 종류(1~5), `fruitType`은 가니시의 종류(1~3), `drinkR/G/B`는 음료 색상을 저장한다. `showGlass`, `showDrink`, `showGarnish`는 각 요소의 표시 여부를 결정하며 초기값은 모두 `false`이다.
## 3. 잔과 음료
| glassType | 잔 | 표현 방식 |
|---|---|---|
| 1 | Collins | 직선형 잔 |
| 2 | Pilsner | 위가 넓은 잔 |
| 3 | Martini | V자 보울, 스템과 베이스 |
| 4 | Champagne | 좁고 긴 보울, 스템과 베이스 |
| 5 | Hurricane | 넓은 윗부분과 좁은 아랫부분, 스템과 베이스 |
각 잔의 형태에 맞춰 `quad()`로 음료를 그리고 `fill(drinkR, drinkG, drinkB, 190)`으로 반투명 색상을 적용한다. `line()`, `ellipse()`, `rect()` 등을 이용해 잔을 표현한다.

![Collins](images/hw2-p04.png)

*Collins (기존 보고서 4쪽)*

![Pilsner](images/hw2-p05.png)

*Pilsner (기존 보고서 5쪽)*

![Martini](images/hw2-p06.png)

*Martini (기존 보고서 6쪽)*

![Champagne](images/hw2-p07.png)

*Champagne (기존 보고서 7쪽)*

![Hurricane](images/hw2-p08.png)

*Hurricane (기존 보고서 8쪽)*
## 4. 가니시
`fruitType`에 따라 라임(100, 190, 70), 레몬(245, 220, 60), 오렌지(245, 140, 40) 색상을 선택한다. 잔 종류별로 `triangle()`의 좌표를 달리하여 웨지가 림에 걸쳐 보이도록 한다.

![잔과 가니시 조합](images/hw2-p10.png)

*잔과 가니시 조합 (기존 보고서 10쪽)*
## 5. 조작 방법과 이벤트
| 입력 | 기능 |
|---|---|
| W | 벽 RGB 값 랜덤 변경 |
| T | 테이블 RGB 값 랜덤 변경 |
| G | 5가지 잔 중 랜덤 선택, 음료와 가니시 초기화 |
| D | 잔이 있을 때 음료 RGB 랜덤 생성, 가니시 초기화 |
| F | 음료가 있을 때 3가지 가니시 중 랜덤 선택 |
| P | `saveCanvas('cocktail', 'jpg')`로 이미지 저장 |
| 마우스 클릭 | 초기 배경 색상 및 표시 상태 복원 |
`keyPressed()`에서 `random(256)`으로 배경 색을, `int(random(1, 6))`으로 잔 종류를 선택한다. 음료는 `random(80, 256)`으로 각 RGB 값을 결정하며 가니시는 `int(random(1, 4))`로 선택한다. `mousePressed()`는 시작 화면으로 되돌린다.

![벽과 테이블 색 변화](images/hw2-p11.png)

*벽과 테이블 색 변화 (기존 보고서 11쪽)*

![음료 색 변화](images/hw2-p12.png)

*음료 색 변화 (기존 보고서 12쪽)*

---

기존 제출 보고서를 바탕으로 웹 열람용 마크다운으로 재구성하였다.
