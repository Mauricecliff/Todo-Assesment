import { useMemo, useState } from 'react';
import { useTransactions } from './useTransactions';
import type { StatusFilter, TransactionTypeFilter } from './types';

const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0
});

function App() {
  const { loading, transactions } = useTransactions();
  const [typeFilter, setTypeFilter] = useState<TransactionTypeFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) => {
        if (typeFilter !== 'all' && transaction.type !== typeFilter) {
          return false;
        }

        if (statusFilter !== 'all' && transaction.status !== statusFilter) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const first = new Date(a.date).getTime();
        const second = new Date(b.date).getTime();
        return sortOrder === 'newest' ? second - first : first - second;
      });
  }, [transactions, typeFilter, statusFilter, sortOrder]);

  const summary = useMemo(() => {
    return transactions.reduce(
      (acc, transaction) => {
        if (transaction.type === 'credit') {
          acc.totalCredits += transaction.amount;
        } else {
          acc.totalDebits += transaction.amount;
        }

        acc.netBalance = acc.totalCredits - acc.totalDebits;
        return acc;
      },
      { totalCredits: 0, totalDebits: 0, netBalance: 0 }
    );
  }, [transactions]);

  return (
    <main className="page">
      <section className="header-row">
        <h1>Transaction Dashboard</h1>
      </section>

      <section className="summary-grid">
        <article className="summary-card">
          <h2>Total Credits</h2>
          <p>{naira.format(summary.totalCredits)}</p>
        </article>
        <article className="summary-card">
          <h2>Total Debits</h2>
          <p>{naira.format(summary.totalDebits)}</p>
        </article>
        <article className="summary-card">
          <h2>Net Balance</h2>
          <p>{naira.format(summary.netBalance)}</p>
        </article>
      </section>

      <section className="controls">
        <label>
          Type
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as TransactionTypeFilter)}>
            <option value="all">All</option>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>
        </label>

        <label>
          Status
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}>
            <option value="all">All</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>
        </label>

        <label>
          Date
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'newest' | 'oldest')}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </section>

      <section className="table-wrap">
        {loading ? (
          <p className="loading">Loading transactions...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.id}</td>
                  <td>{naira.format(transaction.amount)}</td>
                  <td className={`tag ${transaction.type}`}>{transaction.type}</td>
                  <td className={`tag ${transaction.status}`}>{transaction.status}</td>
                  <td>{new Date(transaction.date).toLocaleDateString('en-NG')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export default App;
