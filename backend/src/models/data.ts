export interface User {
  id: number;
  username: string;
  password: string;
}

export interface Account {
  userId: number;
  balance: number;
}

export const users: User[] = [
  { id: 1, username: "john", password: "1234" }
];

export const accounts: Account[] = [
  { userId: 1, balance: 10000 }
];

