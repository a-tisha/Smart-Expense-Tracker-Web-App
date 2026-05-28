import React, { useState, useEffect } from 'react';
import KPIs from '../components/KPIs';
import Charts from '../components/Charts';

export default function Dashboard({ token, onLogout }) {
  const [summary, setSummary] = useState({ totals: { income: 0, expenses: 0, balance: 0 }, categoryDistribution: [] });
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [txForm, setTxForm] = useState({ amount: '', type: 'EXPENSE', category: 'Food', description: '', date: '' });
  const [bForm, setBForm] = useState({ category: 'Food', amount: '' });

  const fetchAllData = async () => {
    const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };
    try {
      const [sumRes, bRes, txRes] = await Promise.all([
        fetch('http://localhost:3001/api/dashboard/summary', { headers }),
        fetch('http://localhost:3001/api/budgets/summary', { headers }),
        fetch('http://localhost:3001/api/transactions', { headers })
      ]);
      setSummary(await sumRes.json());
      setBudgets(await bRes.json());
      setTransactions(await txRes.json());
    } catch (err) {
      console.error('Data sync exception loop:', err);
    }
  };

  useEffect(() => { fetchAllData(); }, []);

  const handleTxSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/transactions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...txForm, amount: Number(txForm.amount) })
      });
      if (res.ok) {
        setTxForm({ amount: '', type: 'EXPENSE', category: 'Food', description: '', date: '' });
        fetchAllData();
      }
    } catch (err) { console.error(err); }
  };

  const handleBudgetSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/budgets', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...bForm, amount: Number(bForm.amount) })
      });
      if (res.ok) {
        setBForm({ category: 'Food', amount: '' });
        fetchAllData();
      }
    } catch (err) { console.error(err); }
  };

  const deleteTx = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/api/transactions/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchAllData();
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>Smart Expense Core</h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', margin: '4px 0 0 0' }}>MERN Full-Stack Production Environment</p>
        </div>
        <button onClick={onLogout} style={{ backgroundColor: '#f1f5f9', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: '#475569' }}>Logout Session</button>
      </header>

      {budgets.filter(b => b.warningTrigger).map((b, i) => (
        <div key={i} style={{ backgroundColor: b.isExceeded ? '#fff1f2' : '#fffbeb', border: `1px solid ${b.isExceeded ? '#ffe4e6' : '#fef3c7'}`, color: b.isExceeded ? '#991b1b' : '#92400e', padding: '16px', borderRadius: '12px', marginBottom: '16px', fontSize: '14px' }}>
          ⚠️ <strong>Budget Limit Event:</strong> Sector <strong>{b.category}</strong> allocation limit reached ({b.spent} / {b.allocated}).
        </div>
      ))}

      <KPIs totals={summary.totals} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginTop: '32px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#334155' }}>Categorical Expenditure Distribution</h3>
          <Charts data={summary.categoryDistribution} />
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#334155' }}>Configure Sector Limit Caps</h3>
          <form onSubmit={handleBudgetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <select style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={bForm.category} onChange={e => setBForm({ ...bForm, category: e.target.value })}>
              {['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education'].map(c => <option key={c}>{c}</option>)}
            </select>
            <input type="number" style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} placeholder="Cap Limit Amount" value={bForm.amount} onChange={e => setBForm({ ...bForm, amount: e.target.value })} required />
            <button type="submit" style={{ backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Inject Limit Cap</button>
          </form>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px', marginTop: '32px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#334155' }}>Log Account Transaction Node</h3>
          <form onSubmit={handleTxSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button type="button" style={{ padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer', backgroundColor: txForm.type === 'EXPENSE' ? '#fff1f2' : '#fff', color: txForm.type === 'EXPENSE' ? '#e11d48' : '#000', fontWeight: 'bold' }} onClick={() => setTxForm({ ...txForm, type: 'EXPENSE' })}>Expense</button>
              <button type="button" style={{ padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer', backgroundColor: txForm.type === 'INCOME' ? '#ecfdf5' : '#fff', color: txForm.type === 'INCOME' ? '#059669' : '#000', fontWeight: 'bold' }} onClick={() => setTxForm({ ...txForm, type: 'INCOME' })}>Income</button>
            </div>
            <input type="number" style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} placeholder="Transaction Value Amount" value={txForm.amount} onChange={e => setTxForm({ ...txForm, amount: e.target.value })} required />
            <select style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={txForm.category} onChange={e => setTxForm({ ...txForm, category: e.target.value })}>
              {txForm.type === 'EXPENSE'
                ? ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education'].map(c => <option key={c}>{c}</option>)
                : ['Salary', 'Freelance'].map(c => <option key={c}>{c}</option>)
              }
            </select>
            <input type="date" style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={txForm.date} onChange={e => setTxForm({ ...txForm, date: e.target.value })} required />
            <input type="text" style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} placeholder="Descriptive key details" value={txForm.description} onChange={e => setTxForm({ ...txForm, description: e.target.value })} />
            <button type="submit" style={{ backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Commit Entry Node</button>
          </form>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#334155' }}>Historical Ledger Feed Documents</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#94a3b8', borderBottom: '1px solid #f1f5f9' }}>
                  <th style={{ paddingBottom: '12px' }}>Timeline</th>
                  <th style={{ paddingBottom: '12px' }}>Sector</th>
                  <th style={{ paddingBottom: '12px', textAlign: 'right' }}>Volume</th>
                  <th style={{ paddingBottom: '12px', textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t._id} style={{ borderBottom: '1px solid #f8fafc' }}>
                    <td style={{ padding: '12px 0' }}>{new Date(t.date).toLocaleDateString()}</td>
                    <td style={{ padding: '12px 0' }}><span style={{ backgroundColor: t.type === 'INCOME' ? '#e6f4ea' : '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', color: t.type === 'INCOME' ? '#137333' : '#334155' }}>{t.category}</span></td>
                    <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: 'bold', color: t.type === 'INCOME' ? '#16a34a' : '#1e293b' }}>
                      {t.type === 'INCOME' ? `+₹${t.amount}` : `-₹${Math.abs(t.amount)}`}
                    </td>
                    <td style={{ padding: '12px 0', textAlign: 'center' }}>
                      <button onClick={() => deleteTx(t._id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>Prune</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}