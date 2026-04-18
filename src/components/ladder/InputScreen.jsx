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

export default function InputScreen({ onStart }) {
  const [n, setN] = useState(6);
  const [names, setNames] = useState(() => Array(30).fill(''));
  const [results, setResults] = useState(() => Array(30).fill(''));

  const handleN = (value) => {
    const nv = Math.max(MIN_N, Math.min(MAX_N, Number(value) || MIN_N));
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
