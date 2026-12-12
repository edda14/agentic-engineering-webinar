export interface Question {
  day: number;
  type: 'mc';
  question: string;
  options: string[];
  correctIndex: number;
  reward: string;
}
