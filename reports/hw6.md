# Assignment 6 — What If It Existed?

[원본 PDF 전체 보기 (23쪽)](hw6.pdf)

## YOUNIVERSE

직접 디자인한 픽셀아트 행성을 발사하고 나만의 우주에 배치하는 인터랙티브 웹 게임.

[작품 실행](../assignment6/) · [포트폴리오](../index.html)

## 1. 아이디에이션
**나만의 행성을 나만의 우주에 띄울 수 있다면?**
텅 빈 행성을 직접 꾸미고 이름을 붙여 우주로 발사하는 2D 픽셀아트 기반 인터랙티브 웹 게임이다. 제작한 행성을 개인 우주에 모으고 위치·크기·기울기를 조절하며 이미지로 저장할 수 있도록 기획했다.
## 2. PRD (초기 기획)
초기 기획의 핵심 시나리오는 시작 화면 → 회색 행성 등장 → 바탕색 및 표면 색칠 → 지형·대기·장식 추가 → 이름 입력 → 발사 → 개인 우주 배치 → 프로필·우주 저장 → 새 행성 제작의 순서이다.
아래는 초기 요구사항과 수용 기준이며, 후속 수정 단계에서 일부 기능이 변경되었다.
| 기능 | 요구사항 및 수용 기준 |
|---|---|
| A 시작 화면 | START 및 MY UNIVERSE, 회색 행성, 비어 있는 우주 화면 |
| B 기본색상 및 색칠 | 팔레트와 브러시, 연속 드래그, 원형 영역 제한, 크기 조절, ERASER 및 UNDO, 기존 장식 유지 |
| C 표면 재료 | 모래·바다·숲·사막·용암·빙하·수정, 재료별 패턴, 연속 배치 및 저장, 원형 경계 유지 |
| D 대기 및 기후 | 구름·비·눈·번개·오로라·별가루, 토글과 동시 적용, 애니메이션 및 설정 복원 |
| E 고리 및 위성 | NONE/THIN/THICK/DOUBLE, 색상·기울기, 최대 위성 3개, 크기·색상, 소행성 및 발광, 설정 유지 |
| F 이름 및 프로필 | FINISH PLANET, 한글·영문 1~20자, 고유 ID, 이름·색·지형·효과·고리·위성·제작날짜, BACK |
| G 발사 | 위쪽으로 이동하며 작아지는 애니메이션, 별가루, MY UNIVERSE 전환, 중복 저장 방지 및 데이터 유지 |
| H 개인 밤하늘 | 모든 행성 표시, 가급적 겹치지 않는 배치, 드래그 및 좌표 저장, 상세 정보, 새 행성 생성, 삭제 확인 |
| I 도감 및 이미지 | PLANET PASSPORT, PNG 카드·우주 이미지 저장, 조작 버튼 제외, 이름 및 색상 유지 |
| J 데이터 및 상태 | localStorage에 고유 ID·외형·이름·날짜·배치 저장, 재접속 복원, 여러 행성 데이터 유지, 저장 실패 안내 |
초기 화면 상태는 START, DELIVERY, EDITOR, NAMING, LAUNCH, UNIVERSE, COLLECTION, PASSPORT 등으로 구분하도록 설계했다.
## 3. 확인 및 수정 (바이브코딩)
### UI 및 진입 연출
배경을 더 진한 보라색으로 수정하고 불필요한 문구, 식물 장식, 격자 테이블, 음악, 작은 별 문양을 제거했다. 게임 화면 크기와 여백을 조정하고 버튼 색과 영문 명칭을 통일했다. 택배 상자 대신 별똥별이 다가오고 보라색 빛이 퍼지는 진입 애니메이션으로 변경했다.
### 행성 색칠, 대기, 장식
BASE와 PAINT에 RGB/HSV 컬러피커를 적용하고 BLEND를 추가했다. 별도의 SURFACE 메뉴 및 완성 화면의 SURFACE 정보는 제거했다. CLOUD의 가장자리를 부드럽게, THUNDER의 위치를 무작위로, AURORA는 연한 무지개빛 효과가 나타났다가 사라지도록 개선했다. ASTEROIDS와 GLOW를 장식 메뉴 상단에 배치하고 고리와 위성의 색상·크기·기울기 설정을 구성했다.
### 완성, 발사 및 개인 우주
Design Your Planet으로 제목을 수정하고 BACK으로 이전 편집 단계에 복귀할 수 있도록 했다. 발사 시 행성이 위로 올라가는 연출은 유지하되 문이 열리는 효과는 제거했다. 우주 배경은 남색, 보라색, 붉은색, 초록색이 시간에 따라 은은하게 변화하도록 했으며 반짝이는 별과 유성우를 추가했다. 행성 드래그, 크기 및 기울기 조절과 자동 저장을 구현하고 중복 생성 버튼을 정리했다.
### 행성 보관·열람 및 도움말
PLANET PASSPORT를 MY PLANET으로, 저장 버튼을 TAKE A PICTURE OF THE PLANET으로, 삭제 버튼을 DELETE PLANET으로 변경했다. 사진 저장 시 행성의 크기는 일정하게 유지하고 불필요한 카드 문구를 제거했다. 삭제 시 행성 색의 입자가 불꽃놀이처럼 퍼지고 사라지는 효과를 추가했다. HOW TO PLAY를 상단으로 옮기고 기능별 도움말과 브라우저 저장 관련 안내를 정리했다.
## 4. 최종 구현 화면 및 사용 방법
### START
START CREATING으로 행성 제작을 시작하거나 MY UNIVERSE로 기존 개인 우주를 열 수 있다. 상단에는 Create Your Planet, MY UNIVERSE, HOW TO PLAY 메뉴가 있다.

![시작 화면](images/hw6-p11.png)

*시작 화면 (기존 보고서 11쪽)*
### PAINT
BASE로 기본색, PAINT로 표면 색상을 설정한다. 컬러피커와 브러시로 색칠하고 ERASER, EYEDROPPER, BLEND, UNDO, RESET을 활용한다. FINISH PLANET으로 다음 단계에 진입한다.

![행성 디자인 화면](images/hw6-p12.png)

*행성 디자인 화면 (기존 보고서 12쪽)*
### ATMOSPHERE
Cloud, Rain, Snow, Thunder, Aurora의 5종 효과를 개별 토글로 켜거나 끌 수 있고 여러 효과를 동시에 적용할 수 있다.

![대기 효과](images/hw6-p13.png)

*대기 효과 (기존 보고서 13쪽)*
### DECORATION
ASTEROIDS와 GLOW를 켜거나 끄고, NONE/THIN/THICK/DOUBLE 고리 종류, RGB/HEX 색상, LEFT/CENTER/RIGHT 기울기를 설정한다. LITTLE MOONS에서 최대 3개 위성의 크기와 색상을 지정한다.

![장식 메뉴](images/hw6-p14.png)

*장식 메뉴 (기존 보고서 14쪽)*
### NAME YOUR PLANET
공백 제외 1~20자 이름을 지정하고 BASE COLOR, ATMOSPHERE, RING, MOONS 정보를 확인한다. BACK TO DESIGN으로 돌아가거나 LAUNCH MY PLANET으로 행성을 발사한다.

![이름 입력 및 발사](images/hw6-p15.png)

*이름 입력 및 발사 (기존 보고서 15쪽)*
### MY UNIVERSE
행성을 드래그해 배치하고 클릭하면 MY PLANET 상세 정보가 열린다. COLLECTION으로 목록을 보거나 SAVE MY UNIVERSE로 우주 이미지를 저장하고 CREATE NEW PLANET으로 새 행성을 만든다.

![개인 우주](images/hw6-p16.png)

*개인 우주 (기존 보고서 16쪽)*
### PLANET COLLECTION
제작한 행성들을 카드로 표시하고 일련번호와 제작 날짜를 확인한다. 카드를 클릭하면 MY PLANET 상세 화면을 열 수 있다.

![행성 도감](images/hw6-p17.png)

*행성 도감 (기존 보고서 17쪽)*
### MY PLANET
SIZE IN MY UNIVERSE와 TILT 슬라이더로 크기 및 기울기를 조절하며 변경 내용은 자동 저장된다. TAKE A PICTURE OF THE PLANET으로 PNG를 저장하고 DELETE PLANET으로 행성을 삭제할 수 있다.

![행성 상세 화면](images/hw6-p18.png)

*행성 상세 화면 (기존 보고서 18쪽)*
행성 데이터는 현재 브라우저에 저장된다. 브라우저 데이터를 삭제하면 사라질 수 있으며 다른 기기로 자동 이전되지 않는다.
## 5. 완성 및 배포
기존 보고서에 기록한 배포 주소: [YOUNIVERSE GitHub Pages](https://lhs0301.github.io/youniverse/). 현재 포트폴리오의 작품 실행 링크는 상단에서 확인할 수 있다.

![태양계 행성 제작 예시](images/hw6-p20.png)

*태양계 행성 제작 예시 (기존 보고서 20쪽)*

![태양계 행성 프로필](images/hw6-p21.png)

*태양계 행성 프로필 (기존 보고서 21쪽)*

![창작 행성으로 구성한 우주](images/hw6-p22.png)

*창작 행성으로 구성한 우주 (기존 보고서 22쪽)*

![창작 행성 프로필](images/hw6-p23.png)

*창작 행성 프로필 (기존 보고서 23쪽)*

---

기존 제출 보고서를 바탕으로 웹 열람용 마크다운으로 재구성하였다.
