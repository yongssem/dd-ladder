export const playerColors = [
  '#FF6B6B',
  '#4ECDC4',
  '#FFE66D',
  '#95E1D3',
  '#F38181',
  '#AA96DA',
  '#FCBAD3',
  '#A8E6CF',
  '#FFD3B6',
  '#C7CEEA',
];

export const colorFor = (i) => playerColors[i % playerColors.length];
