import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import PixelLayout from './components/pixel/PixelLayout';
import PixelButton from './components/pixel/PixelButton';
import PixelBox from './components/pixel/PixelBox';
import InputScreen from './components/ladder/InputScreen';
import LadderCanvas from './components/ladder/LadderCanvas';
import ResultTable from './components/ladder/ResultTable';
import { buildLadder, resolveAll } from './lib/ladder';

export default function App() {
  const [step, setStep] = useState(1); // 1 입력 | 2 사다리 | 3 결과
  const [names, setNames] = useState([]);
  const [results, setResults] = useState([]);
  const [ladder, setLadder] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [revealed, setRevealed] = useState([]);
  const [focusIdx, setFocusIdx] = useState(null);

  const mapping = useMemo(
    () => (ladder ? resolveAll(ladder) : []),
    [ladder],
  );

  const handleStart = ({ names: ns, results: rs }) => {
    setNames(ns);
    setResults(rs);
    setLadder(buildLadder(ns.length));
    setRevealed(Array(ns.length).fill(false));
    setAnimating(false);
    setFocusIdx(null);
    setStep(2);
  };

  const handleGo = () => {
    setRevealed(Array(names.length).fill(false));
    setAnimating(true);
  };

  const handleArrive = (i, endCol) => {
    setRevealed((prev) => {
      const next = [...prev];
      next[endCol] = true;
      return next;
    });
  };

  const handleAnimationEnd = () => {
    setAnimating(false);
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#FF9500', '#4A90E2', '#FFE66D', '#FF6B6B', '#4ECDC4'],
      shapes: ['square'],
      scalar: 1.1,
    });
    setTimeout(() => setStep(3), 600);
  };

  const handleRedraw = () => {
    setLadder(buildLadder(names.length));
    setRevealed(Array(names.length).fill(false));
    setAnimating(false);
    setFocusIdx(null);
    setStep(2);
  };

  const handleReset = () => {
    setStep(1);
    setLadder(null);
    setNames([]);
    setResults([]);
    setRevealed([]);
    setFocusIdx(null);
  };

  return (
    <PixelLayout>
      {step === 1 && <InputScreen onStart={handleStart} />}

      {step === 2 && ladder && (
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xl font-bold">🪜 사다리 타기</h2>
            <div className="flex gap-2">
              <PixelButton variant="ghost" onClick={handleReset}>
                ← 처음으로
              </PixelButton>
              <PixelButton
                variant="secondary"
                onClick={handleRedraw}
                disabled={animating}
              >
                🔀 사다리 다시
              </PixelButton>
              <PixelButton onClick={handleGo} disabled={animating}>
                {animating ? '🏃 이동중...' : '🎬 출발!'}
              </PixelButton>
            </div>
          </div>

          <LadderCanvas
            ladder={ladder}
            names={names}
            results={results}
            revealed={revealed}
            animating={animating}
            onArrive={handleArrive}
            onAnimationEnd={handleAnimationEnd}
            focusIdx={focusIdx}
          />

          {!animating && (
            <PixelBox className="!p-3">
              <p className="text-sm text-center">
                💡 팁: 아래 번호를 눌러 해당 학생 경로만 미리 볼 수 있어요
              </p>
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {names.map((name, i) => (
                  <button
                    key={i}
                    onClick={() =>
                      setFocusIdx((cur) => (cur === i ? null : i))
                    }
                    className={`pixel-btn !px-3 !py-1 text-sm ${
                      focusIdx === i ? '' : 'pixel-btn-ghost'
                    }`}
                    style={
                      focusIdx === i
                        ? { background: '#FFE66D' }
                        : undefined
                    }
                  >
                    {i + 1}. {name}
                  </button>
                ))}
              </div>
            </PixelBox>
          )}
        </div>
      )}

      {step === 3 && ladder && (
        <div className="space-y-4">
          <ResultTable names={names} results={results} mapping={mapping} />
          <div className="flex justify-center gap-2 flex-wrap">
            <PixelButton variant="ghost" onClick={handleReset}>
              ← 처음으로
            </PixelButton>
            <PixelButton variant="secondary" onClick={() => setStep(2)}>
              🪜 사다리 다시 보기
            </PixelButton>
            <PixelButton onClick={handleRedraw}>
              🔁 한 번 더 뽑기
            </PixelButton>
          </div>
        </div>
      )}
    </PixelLayout>
  );
}
