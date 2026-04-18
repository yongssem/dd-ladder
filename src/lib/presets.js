export const PRESETS = [
  {
    id: 'clean',
    label: '🧹 청소당번',
    items: [
      '교실청소',
      '칠판청소',
      '창문닦기',
      '책상정리',
      '쓰레기버리기',
      '분리수거',
      '화장실청소',
      '복도청소',
      '사물함정리',
      '꽝',
    ],
  },
  {
    id: 'order',
    label: '🎤 발표순서',
    items: null, // N명 → 1번 ~ N번 동적 생성
    dynamic: (n) => Array.from({ length: n }, (_, i) => `${i + 1}번`),
  },
  {
    id: 'snack',
    label: '🍪 간식고르기',
    items: ['과자', '음료', '과일', '빵', '사탕', '젤리', '초코', '꽝'],
  },
  {
    id: 'group',
    label: '👥 모둠역할',
    items: ['모둠장', '기록이', '발표이', '정리이', '꽝'],
  },
  {
    id: 'luck',
    label: '🎁 꽝없는 선물',
    items: ['대박', '중박', '소박', '쏠쏠', '한번더', '행운', '희망', '러키'],
  },
];

// N명에 맞게 프리셋 아이템 N개로 패딩/자르기
export function applyPreset(presetId, n) {
  const p = PRESETS.find((x) => x.id === presetId);
  if (!p) return null;
  let items = p.dynamic ? p.dynamic(n) : [...p.items];
  if (items.length >= n) return items.slice(0, n);
  // 부족하면 '꽝'으로 패딩
  while (items.length < n) items.push('꽝');
  return items;
}
