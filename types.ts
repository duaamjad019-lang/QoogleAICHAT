
export enum Sender {
  User,
  AI,
}

export interface Source {
  uri: string;
  title: string;
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  sources?: Source[];
}
