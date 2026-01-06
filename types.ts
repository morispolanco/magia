
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  isOpportunity?: boolean;
}
