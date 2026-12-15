//WheelColors.ts

export const WHEEL_COLORS = [
  '#8E6C88',
  '#A67BAA',
  '#B58DB6',
  '#DDB8DA',
] as const;

export const DARK_TEXT_COLOR = '#2A1E29';
export const LIGHT_TEXT_COLOR = '#FFFFFF';

const LIGHT_COLORS = new Set<string>(['#B58DB6', '#DDB8DA']);

export function getSegmentTextColor(color: string): string {
  return LIGHT_COLORS.has(color) ? DARK_TEXT_COLOR : LIGHT_TEXT_COLOR;
}
