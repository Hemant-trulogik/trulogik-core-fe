export const FEATURE_ICON_COLORS = {
  BLUE: '#155AD1',
  BLUE_MID: '#4B83E5',
  BLUE_PALE: '#93B4EC',
  BG: '#EEF3FC',
} as const;

export const DOMAIN_TUNED_ICON = {
  OUTER_NODES: [
    { x: 50, y: 14 },
    { x: 78, y: 30 },
    { x: 78, y: 66 },
    { x: 50, y: 82 },
    { x: 22, y: 66 },
    { x: 22, y: 30 },
  ],
  INTERVAL: 520,
} as const;

export const UNIFIED_PAYER_ICON = {
  SOURCE_YS: [18, 50, 82],
  MX: 58,
  MY: 50,
} as const;

export const WORKFLOW_ICON = {
  NODES: [
    { x: 50, y: 18 },
    { x: 24, y: 52 },
    { x: 76, y: 52 },
    { x: 50, y: 82 },
  ],
  LINES: [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ] as [number, number][],
  INTERVAL: 700,
} as const;

export const OUTCOMES_ICON = {
  BASE_Y: 76,
  BARS: [
    { x: 14, h: 20, color: '#93B4EC' },
    { x: 30, h: 34, color: '#4B83E5' },
    { x: 46, h: 48, color: '#4B83E5' },
    { x: 62, h: 60, color: '#155AD1' },
  ],
} as const;
