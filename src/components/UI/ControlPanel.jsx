import React from 'react';

const ControlPanel = ({ transitions, onFireTransition, onReset, isTransitionEnabled }) => {
  return (
    <div className="panel">
      <h2>Contrôles</h2>
      <div className="grid grid-2" style={{marginBottom:12}}>
        <button className="secondary" onClick={onReset}>Réinitialiser</button>
      </div>
      <h3>Transitions</h3>
      <div className="grid">
        {Object.entries(transitions).map(([id, t]) => (
          <button
            key={id}
            onClick={() => onFireTransition(id)}
            className={isTransitionEnabled(id) ? 'enabled' : 'disabled'}
            disabled={!isTransitionEnabled(id)}
            title={t.label}
          >
            {id} — {t.label}
          </button>
        ))}
      </div>
    </div>
  );
};
export default ControlPanel;
