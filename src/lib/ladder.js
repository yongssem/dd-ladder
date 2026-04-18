// 사다리 공정성 보장: N개 세로줄 → N-1 슬롯 × rows 행
// bars[r][c] = true 이면 c번과 c+1번 세로줄을 이 행에서 가로로 연결

export function buildLadder(n, rows) {
  const cols = n;
  const slotCount = cols - 1;
  const rowCount = rows ?? Math.max(8, n * 2 + 4);
  const bars = Array.from({ length: rowCount }, () => Array(slotCount).fill(false));

  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < slotCount; c++) {
      // 인접 슬롯이 이미 true면 금지 (교차 방지)
      if (c > 0 && bars[r][c - 1]) continue;
      // 50% 확률
      if (Math.random() < 0.5) bars[r][c] = true;
    }
  }
  return { bars, rows: rowCount, cols };
}

// 출발 col에서 각 행을 내려가며 가로줄 만나면 옆으로 이동
// 경로 반환: [{ row, col }, ...] (행 0 시작, 마지막 행 이후 도착)
export function tracePath(startCol, ladder) {
  const { bars, rows } = ladder;
  const path = [{ row: -1, col: startCol }];
  let col = startCol;

  for (let r = 0; r < rows; r++) {
    // 왼쪽 슬롯(col-1) 가로줄 체크
    if (col > 0 && bars[r][col - 1]) {
      path.push({ row: r, col, side: 'in' });
      col = col - 1;
      path.push({ row: r, col, side: 'out' });
    } else if (col < ladder.cols - 1 && bars[r][col]) {
      path.push({ row: r, col, side: 'in' });
      col = col + 1;
      path.push({ row: r, col, side: 'out' });
    }
    // 다음 행까지 그냥 내려감 (path에 명시 안 해도 됨)
  }
  path.push({ row: rows, col });
  return { path, endCol: col };
}

// 모든 출발점의 최종 도착 col 배열
export function resolveAll(ladder) {
  const result = [];
  for (let i = 0; i < ladder.cols; i++) {
    result.push(tracePath(i, ladder).endCol);
  }
  return result;
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
