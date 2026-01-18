export enum CalcMode {
  CALC_PACE = 'CALC_PACE', // Input: Dist, Time -> Output: Pace
  CALC_TIME = 'CALC_TIME', // Input: Dist, Pace -> Output: Time
  CALC_DIST = 'CALC_DIST', // Input: Pace, Time -> Output: Dist
}

export interface TimeState {
  hours: string;
  minutes: string;
  seconds: string;
}

export interface PaceState {
  minutes: string;
  seconds: string;
}

export const COMMON_DISTANCES = [
  { label: '5K', value: 5 },
  { label: '10K', value: 10 },
  { label: '半马', value: 21.0975 },
  { label: '全马', value: 42.195 },
];