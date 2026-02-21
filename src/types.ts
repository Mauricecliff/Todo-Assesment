export type Transaction = {
  id: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'success' | 'failed';
  date: string;
};

export type TransactionTypeFilter = Transaction['type'] | 'all';
export type StatusFilter = Transaction['status'] | 'all';
