import { useEffect, useState } from 'react';
import type { Transaction } from './types';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TXN-1001', amount: 5000, type: 'credit', status: 'success', date: '2026-01-02T08:00:00Z' },
  { id: 'TXN-1002', amount: 1200, type: 'debit', status: 'success', date: '2026-01-05T10:00:00Z' },
  { id: 'TXN-1003', amount: 3500, type: 'credit', status: 'failed', date: '2026-01-12T11:30:00Z' },
  { id: 'TXN-1004', amount: 2000, type: 'debit', status: 'failed', date: '2026-01-14T09:45:00Z' },
  { id: 'TXN-1005', amount: 8700, type: 'credit', status: 'success', date: '2026-01-20T13:05:00Z' },
  { id: 'TXN-1006', amount: 2400, type: 'debit', status: 'success', date: '2026-01-23T17:20:00Z' }
];

export function useTransactions() {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTransactions(MOCK_TRANSACTIONS);
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  return { loading, transactions };
}
