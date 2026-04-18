import { useEffect, useRef } from 'react';
import { colorFor } from '../../lib/colors';
import { tracePath } from '../../lib/ladder';

const COL_GAP = 60;       // 세로줄 간격
const ROW_GAP = 28;       // 행 간격
const MARGIN_X = 40;
const MARGIN_Y = 30;
const BALL = 18;          // 공 반쪽 크기(정사각형 한 변 = BALL*2)
const STEP_PX = 4;        // 프레임당 이동 픽셀 (steps 느낌)

export default function LadderCanvas({
  ladder,           // { bars, rows, cols }
  names,            // string[N]
  results,          // string[N]
  revealed,         // boolean[N] — 도착한 플레이어만 true
  animating,        // boolean
  onAnimationEnd,   // () => void
  onArrive,         // (idx, endCol) => void — 각 공이 바닥 도착할 때
  focusIdx,         // number | null — 특정 학생 경로 하이라이트
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const stateRef = useRef(null);

  const width = MARGIN_X * 2 + (ladder.cols - 1) * COL_GAP;
  const height = MARGIN_Y * 2 + ladder.rows * ROW_GAP;

  // 경로를 화면 좌표 시퀀스로 변환
  const buildScreenPath = (startCol) => {
    const { path } = tracePath(startCol, ladder);
    const pts = [];
    // 시작점: 상단 이름 박스 아래
    let prevCol = startCol;
    pts.push({ x: MARGIN_X + startCol * COL_GAP, y: MARGIN_Y });

    let r = 0;
    let col = startCol;
    for (; r < ladder.rows; r++) {
      // 현재 행에서 가로 이동 여부 체크
      let moveDir = 0;
      if (col > 0 && ladder.bars[r][col - 1]) moveDir = -1;
      else if (col < ladder.cols - 1 && ladder.bars[r][col]) moveDir = 1;

      // 이 행의 y 위치까지 수직 이동
      pts.push({ x: MARGIN_X + col * COL_GAP, y: MARGIN_Y + (r + 1) * ROW_GAP });
      if (moveDir !== 0) {
        // 가로 이동
        const newCol = col + moveDir;
        pts.push({ x: MARGIN_X + newCol * COL_GAP, y: MARGIN_Y + (r + 1) * ROW_GAP });
        col = newCol;
      }
    }
    // 바닥까지
    pts.push({ x: MARGIN_X + col * COL_GAP, y: height - MARGIN_Y });
    return { pts, endCol: col };
  };

  // 사다리 + 공들을 현재 상태로 다시 그리기
  const draw = (ctx, positions, endCols) => {
    ctx.clearRect(0, 0, width, height);

    // 세로줄
    ctx.strokeStyle = '#1A2A4A';
    ctx.lineWidth = 6;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    for (let c = 0; c < ladder.cols; c++) {
      const x = MARGIN_X + c * COL_GAP;
      ctx.beginPath();
      ctx.moveTo(x, MARGIN_Y);
      ctx.lineTo(x, height - MARGIN_Y);
      ctx.stroke();
    }

    // 가로줄
    for (let r = 0; r < ladder.rows; r++) {
      for (let c = 0; c < ladder.cols - 1; c++) {
        if (!ladder.bars[r][c]) continue;
        const y = MARGIN_Y + (r + 1) * ROW_GAP;
        const x1 = MARGIN_X + c * COL_GAP;
        const x2 = MARGIN_X + (c + 1) * COL_GAP;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
      }
    }

    // 포커스 경로 (단일 학생 하이라이트)
    if (focusIdx != null && !animating) {
      const { pts } = buildScreenPath(focusIdx);
      ctx.strokeStyle = colorFor(focusIdx);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
    }

    // 공 (사각형)
    positions.forEach((p, i) => {
      ctx.fillStyle = colorFor(i);
      ctx.fillRect(p.x - BALL, p.y - BALL, BALL * 2, BALL * 2);
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.strokeRect(p.x - BALL, p.y - BALL, BALL * 2, BALL * 2);
      // 번호
      ctx.fillStyle = '#1A2A4A';
      ctx.font = 'bold 14px Galmuri11, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), p.x, p.y);
    });
  };

  // 정적 렌더 (animating=false일 때)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!animating) {
      // 공들을 상단에 정렬
      const positions = Array.from({ length: ladder.cols }, (_, i) => ({
        x: MARGIN_X + i * COL_GAP,
        y: MARGIN_Y,
      }));
      draw(ctx, positions);
      return;
    }

    // 애니메이션 초기화
    const plans = Array.from({ length: ladder.cols }, (_, i) =>
      buildScreenPath(i),
    );
    const state = {
      positions: plans.map((p) => ({ x: p.pts[0].x, y: p.pts[0].y })),
      segIdx: Array(ladder.cols).fill(0),
      done: Array(ladder.cols).fill(false),
      plans,
      frame: 0,
    };
    stateRef.current = state;

    const loop = () => {
      state.frame++;
      // 프레임마다 discrete step 이동
      for (let i = 0; i < ladder.cols; i++) {
        if (state.done[i]) continue;
        const pts = state.plans[i].pts;
        const nextSeg = state.segIdx[i] + 1;
        if (nextSeg >= pts.length) {
          if (!state.done[i]) {
            state.done[i] = true;
            onArrive && onArrive(i, state.plans[i].endCol);
          }
          continue;
        }
        const from = state.positions[i];
        const to = pts[nextSeg];
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= STEP_PX) {
          state.positions[i] = { x: to.x, y: to.y };
          state.segIdx[i] = nextSeg;
        } else {
          const ratio = STEP_PX / dist;
          state.positions[i] = {
            x: Math.round(from.x + dx * ratio),
            y: Math.round(from.y + dy * ratio),
          };
        }
      }

      draw(ctx, state.positions);

      if (state.done.every(Boolean)) {
        rafRef.current = null;
        onAnimationEnd && onAnimationEnd();
        return;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animating, ladder, focusIdx]);

  return (
    <div className="w-full overflow-x-auto pixel-scroll">
      <div
        className="mx-auto"
        style={{ width: `${width}px`, minWidth: `${width}px` }}
      >
        {/* 상단 이름 박스 */}
        <div
          className="relative"
          style={{ height: '48px', width: `${width}px` }}
        >
          {names.map((name, i) => (
            <div
              key={i}
              className="absolute pixel-box text-center text-sm font-bold flex items-center justify-center"
              style={{
                left: `${MARGIN_X + i * COL_GAP - 28}px`,
                top: 0,
                width: '56px',
                height: '40px',
                background: colorFor(i),
                padding: 0,
              }}
              title={name}
            >
              <span className="truncate px-1">{name}</span>
            </div>
          ))}
        </div>

        <canvas ref={canvasRef} className="ladder-canvas" />

        {/* 하단 결과 박스 */}
        <div
          className="relative mt-2"
          style={{ height: '48px', width: `${width}px` }}
        >
          {results.map((r, i) => (
            <div
              key={i}
              className="absolute pixel-box text-center text-sm font-bold flex items-center justify-center"
              style={{
                left: `${MARGIN_X + i * COL_GAP - 28}px`,
                top: 0,
                width: '56px',
                height: '40px',
                background: revealed[i] ? '#FFE66D' : '#fff',
                padding: 0,
              }}
              title={revealed[i] ? r : '?'}
            >
              <span className="truncate px-1">
                {revealed[i] ? r : '?'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
