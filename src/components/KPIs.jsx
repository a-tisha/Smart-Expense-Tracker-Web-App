import React from 'react';

export default function KPIs({ totals }) {
  const cardStyle = { 
    backgroundColor: '#ffffff', 
    padding: '20px', 
    borderRadius: '12px', 
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)', 
    flex: 1, 
    minWidth: '200px' 
  };

  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      <div style={{ ...cardStyle, borderLeft: '4px solid #10b981' }}>
        <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', transform: 'uppercase' }}>Total Revenue Inflow</div>
        <h2 style={{ margin: '8px 0 0 0', color: '#1e293b' }}>+₹{totals.income.toFixed(2)}</h2>
      </div>
      <div style={{ ...cardStyle, borderLeft: '4px solid #f43f5e' }}>
        <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', transform: 'uppercase' }}>Total Outflow Debits</div>
        <h2 style={{ margin: '8px 0 0 0', color: '#1e293b' }}>-₹{totals.expenses.toFixed(2)}</h2>
      </div>
      <div style={{ ...cardStyle, borderLeft: '4px solid #6366f1' }}>
        <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', transform: 'uppercase' }}>Net Pool Volume</div>
        <h2 style={{ margin: '8px 0 0 0', color: totals.balance >= 0 ? '#1e293b' : '#e11d48' }}>₹{totals.balance.toFixed(2)}</h2>
      </div>
    </div>
  );
}