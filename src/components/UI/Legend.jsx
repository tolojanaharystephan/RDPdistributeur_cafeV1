import React from 'react';

const Legend = () => (
  <div className="panel">
    <h3>Légende</h3>
    <ul className="legend-list">
      <li><span className="badge">◯</span> Places (états)</li>
      <li><span className="badge">▮</span> Transitions (actions)</li>
      <li><span className="badge">→</span> Arcs (relations)</li>
      <li><span className="badge">nombre rouge</span> Jetons</li>
      <li><span className="badge" style={{background:'#16a34a'}}>verte</span> Transition activée</li>
      <li><span className="badge" style={{background:'#475569'}}>grise</span> Transition désactivée</li>
    </ul>
  </div>
);
export default Legend;
