import { useState } from 'react';
import toast from 'react-hot-toast';
import PixelBox from '../pixel/PixelBox';
import PixelButton from '../pixel/PixelButton';
import PixelInput from '../pixel/PixelInput';
import { PRESETS, applyPreset } from '../../lib/presets';
import { shuffle } from '../../lib/ladder';
import { colorFor } from '../../lib/colors';

const MIN_N = 2;
const MAX_N = 30;
const updates = [
  { date: '2026-12-02', items: ['첫 화면에서 업데이트 날짜와 내역을 볼 수 있어요.', '인원 수에 소수를 입력하면 정수로 표시돼요.', '앱에 쓰는 라이브러리에 보안 패치를 적용했어요.'] },
  { date: '2026-04-19', items: ['2~30명이 함께하는 교실용 사다리 뽑기를 만들었어요.'] },
];

export default function InputScreen({ onStart }) {
  const [n, setN] = useState(6);
  const [names, setNames] = useState(() => Array(30).fill(''));
  const [results, setResults] = useState(() => Array(30).fill(''));

  const handleN = (value) => {
    const nv = Math.max(MIN_N, Math.min(MAX_N, Math.trunc(Number(value)) || MIN_N));
    setN(nv);
  };

  const handlePreset = (presetId) => {
    if (!presetId) return;
    const items = applyPreset(presetId, n);
    if (!items) return;
    const next = [...results];
    for (let i = 0; i < n; i++) next[i] = items[i] ?? '';
    setResults(next);
    toast.success(`${PRESETS.find((p) => p.id === presetId).label} 불러왔어요`);
  };

  const handleShuffle = () => {
    const slice = results.slice(0, n);
    const shuffled = shuffle(slice);
    const next = [...results];
    for (let i = 0; i < n; i++) next[i] = shuffled[i];
    setResults(next);
  };

  const handleStart = () => {
    const finalNames = names.slice(0, n).map((v, i) => v.trim() || `이름없음${i + 1}`);
    const finalResults = results.slice(0, n).map((v) => v.trim() || '꽝');
    onStart({ names: finalNames, results: finalResults });
  };

  return (
    <div className="space-y-4">
      <PixelBox className="!p-5">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-pixel-dark">
          🎯 뚝딱 사다리
        </h1>
        <p className="text-sm text-pixel-dark opacity-80">
          교실용 픽셀 사다리 뽑기 · 2~30명
        </p>
        <details className="mt-2 w-fit max-w-full text-sm text-pixel-dark">
          <summary className="cursor-pointer py-2 font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-pixel-dark">
            업데이트 내역 · <time dateTime={updates[0].date}>{updates[0].date}</time>
          </summary>
          <ol className="space-y-3 border-t border-pixel-dark/20 pt-2">
            {updates.map(({ date, items }, index) => (
              <li key={date}>
                {index > 0 && <time className="font-bold" dateTime={date}>{date}</time>}
                <ul className="ml-4 list-disc space-y-1">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </details>
      </PixelBox>

      <PixelBox>
        <label className="block text-sm font-bold mb-2">
          인원 수 <span className="text-pixel-primary">{n}명</span>
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={MIN_N}
            max={MAX_N}
            value={n}
            onChange={(e) => handleN(e.target.value)}
            className="flex-1 accent-pixel-primary"
          />
          <div className="w-16">
            <PixelInput
              type="number"
              value={String(n)}
              onChange={handleN}
              ariaLabel="인원 수"
            />
          </div>
        </div>
      </PixelBox>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PixelBox>
          <h2 className="font-bold mb-3">👤 이름</h2>
          <div className="space-y-2 max-h-80 overflow-y-auto pixel-scroll pr-1">
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 pixel-box flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: colorFor(i), padding: 0 }}
                >
                  {i + 1}
                </div>
                <PixelInput
                  value={names[i]}
                  onChange={(v) => {
                    const next = [...names];
                    next[i] = v;
                    setNames(next);
                  }}
                  placeholder={`이름${i + 1}`}
                  maxLength={8}
                  ariaLabel={`이름 ${i + 1}`}
                />
              </div>
            ))}
          </div>
        </PixelBox>

        <PixelBox>
          <h2 className="font-bold mb-3">🎁 결과</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            <select
              className="pixel-input !w-auto"
              defaultValue=""
              onChange={(e) => {
                handlePreset(e.target.value);
                e.target.value = '';
              }}
            >
              <option value="" disabled>
                📋 프리셋 선택
              </option>
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <PixelButton variant="secondary" onClick={handleShuffle}>
              🔀 섞기
            </PixelButton>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pixel-scroll pr-1">
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-8 h-8 pixel-box flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <PixelInput
                  value={results[i]}
                  onChange={(v) => {
                    const next = [...results];
                    next[i] = v;
                    setResults(next);
                  }}
                  placeholder={`결과${i + 1}`}
                  maxLength={10}
                  ariaLabel={`결과 ${i + 1}`}
                />
              </div>
            ))}
          </div>
        </PixelBox>
      </div>

      <div className="flex justify-center">
        <PixelButton onClick={handleStart} className="text-lg !px-8 !py-3">
          🎬 사다리 시작
        </PixelButton>
      </div>
      <p className="text-center text-xs text-pixel-dark opacity-60">
        빈칸은 자동으로 "이름없음N" / "꽝" 으로 채워져요
      </p>
    </div>
  );
}
