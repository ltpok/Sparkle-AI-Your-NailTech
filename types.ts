
export enum AppTab {
  HOME = 'home',
  FIND = 'find',
  ASSISTANT = 'assistant',
  CAMERA = 'camera'
}

export interface Salon {
  name: string;
  rating: string;
  address: string;
  phone: string;
  hours: string;
  priceEstimate: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
