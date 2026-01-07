
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  isOpportunity?: boolean;
}

export enum AppStage {
  CHAT = 'CHAT'
}
