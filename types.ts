
export interface MathStep {
  title: string;
  explanation: string;
  formula?: string;
}

export interface MathSolution {
  id: string;
  question: string;
  finalAnswer: string;
  steps: MathStep[];
  timestamp: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type AppView = 'SOLVER' | 'SIGN_IN' | 'SIGN_UP' | 'UPGRADE';

export interface User {
  email: string;
  isPro: boolean;
  name: string;
}
