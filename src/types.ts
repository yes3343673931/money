export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  notes: string;
  paymentMethod: string;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export type ViewState = 'dashboard' | 'analytics' | 'budgets' | 'goals' | 'calendar' | 'settings' | 'add_transaction';

export interface AppState {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  currency: string;
  isDarkMode: boolean;
}
