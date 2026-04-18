## 디자인 톤 (픽셀 아트 스타일 통일)

### 폰트
- Galmuri11 (픽셀 한글 폰트) CDN 사용
```html
<link href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2" rel="stylesheet">
<style>
  @font-face {
    font-family: 'Galmuri11';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2') format('woff2');
  }
  * { font-family: 'Galmuri11', monospace !important; }
</style>
```

### 색상 팔레트
- 메인: #FF9500 (오렌지)
- 서브: #4A90E2 (하늘)
- 배경: #FFF8F0 (크림)
- 사다리 선: #1A2A4A (다크)
- 글자: #1A2A4A
- 그림자: #000000

### 학생 색상 팔레트 (10색 순환)
```javascript
const playerColors = [
  '#FF6B6B', // 빨강
  '#4ECDC4', // 시안
  '#FFE66D', // 노랑
  '#95E1D3', // 민트
  '#F38181', // 코랄
  '#AA96DA', // 라벤더
  '#FCBAD3', // 핑크
  '#A8E6CF', // 연초록
  '#FFD3B6', // 살구
  '#C7CEEA'  // 연보라
];
```

### 픽셀 스타일 CSS (필수 적용)
```css
:root {
  --pixel-primary: #FF9500;
  --pixel-accent: #4A90E2;
  --pixel-bg: #FFF8F0;
  --pixel-dark: #1A2A4A;
  --pixel-shadow: #000000;
}
* {
  font-family: 'Galmuri11', monospace !important;
  image-rendering: pixelated;
}
.pixel-btn {
  border: 3px solid var(--pixel-dark);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  transition: all 0.1s steps(2);
  cursor: pointer;
  padding: 12px 24px;
  background: var(--pixel-primary);
  color: var(--pixel-dark);
  font-weight: bold;
}
.pixel-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--pixel-shadow);
}
.pixel-btn:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--pixel-shadow);
}
.pixel-box {
  border: 3px solid var(--pixel-dark);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  background: white;
}
.pixel-input {
  border: 3px solid var(--pixel-dark);
  box-shadow: inset 2px 2px 0 rgba(0,0,0,0.1);
  border-radius: 0 !important;
  padding: 10px;
  background: white;
}

/* Canvas 컨테이너 */
#ladder-canvas {
  border: 5px solid var(--pixel-dark);
  box-shadow: 8px 8px 0 var(--pixel-shadow);
  background: var(--pixel-bg);
  image-rendering: pixelated;
}
```

### 사다리 그리기 스타일 (Canvas)
```javascript
// 사다리 선: 두껍고 각지게
ctx.lineWidth = 6;
ctx.strokeStyle = '#1A2A4A';
ctx.lineCap = 'square';  // 모서리 각지게
ctx.lineJoin = 'miter';

// 학생 공: 사각형으로 (원 X)
ctx.fillStyle = playerColor;
ctx.fillRect(x - 15, y - 15, 30, 30);
ctx.strokeStyle = '#000000';
ctx.lineWidth = 3;
ctx.strokeRect(x - 15, y - 15, 30, 30);
```

### 결과 표 스타일
```css
.result-table {
  border: 3px solid var(--pixel-dark);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  background: white;
}
.result-table th {
  background: var(--pixel-accent);
  color: white;
  padding: 8px;
  border: 2px solid var(--pixel-dark);
}
.result-table td {
  padding: 8px;
  border: 2px solid var(--pixel-dark);
}
```

### 금지 사항
❌ border-radius X (학생 공도 사각형으로)
❌ smooth 애니메이션 X (steps() 사용)
❌ arc() 원 그리기 X (fillRect 사각형만)
❌ Pretendard X
❌ 그라디언트 X
❌ rounded 클래스 X