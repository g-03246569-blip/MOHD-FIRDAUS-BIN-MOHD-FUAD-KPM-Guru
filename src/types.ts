export type Subtopic = 
  | '4.1 Keseimbangan Haba'
  | '4.2 Muatan Haba Tentu'
  | '4.3 Haba Pendam Tentu'
  | '4.4 Hukum-hukum Gas';

export type Difficulty = 'Asas' | 'Sederhana' | 'Tinggi (KBAT)';

export interface Question {
  id: number;
  subtopic: Subtopic;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, or 3
  explanation: string;
  formulaHint?: string;
  diagramSvgType?: 'thermometer' | 'phase_change' | 'piston_gas' | 'beaker_heating' | 'thermal_contact';
}

export type PowerUpType = 'fiftyFifty' | 'triplePoints' | 'retryAnswer';

export interface PowerUpState {
  fiftyFiftyCount: number;
  triplePointsCount: number;
  retryAnswerCount: number;
  activeTripleForCurrentQuestion: boolean;
  disabledOptionIndicesForCurrentQuestion: number[];
  retryUsedForCurrentQuestion: boolean;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number; // -1 if timed out
  isCorrect: boolean;
  timeTakenSeconds: number;
  pointsEarned: number;
  wasTripleApplied: boolean;
  wasRetryUsed: boolean;
  wasFiftyFiftyUsed: boolean;
}

export interface QuizState {
  studentName: string;
  currentQuestionIndex: number;
  score: number;
  streak: number;
  highestStreak: number;
  timeRemaining: number;
  isPaused: boolean;
  isFinished: boolean;
  answers: UserAnswer[];
  powerUps: PowerUpState;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  percentage: number;
  totalTimeSeconds: number;
  date: string;
}
