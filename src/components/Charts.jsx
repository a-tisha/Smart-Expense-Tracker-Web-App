import React from 'react';

export default function Charts({ data }) {
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const colors = ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f43f5e'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      {data.map((item, idx) => {
        const percentage = (item.value / maxVal) * 100;
        return (
          <div key={idx} style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold', color: '#475569', marginBottom: '4px' }}>
              <span>{item.name}</span>
              <span>₹{item.value.toFixed(2)}</span>
            </div>
            <div style={{ width: '100%', backgroundColor: '#f1f5f9', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ backgroundColor: colors[idx % colors.length], height: '100%', width: `${percentage}%`, borderRadius: '4px', transition: 'width 0.5s ease-in-out' }}></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}