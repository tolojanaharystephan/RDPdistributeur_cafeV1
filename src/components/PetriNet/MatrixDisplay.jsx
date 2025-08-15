import React from 'react';

const MatrixDisplay = ({ marking, incidenceMatrix }) => {
  const transitions = Object.keys(Object.values(incidenceMatrix)[0]);

  return (
    <div className="panel">
      <h3>Matrices de marquage</h3>

      <div className="kpi">
        {Object.entries(marking).map(([p, v]) => (
          <div key={p} className="pill"><strong>{p}</strong>&nbsp;<span className="tag">{v}</span></div>
        ))}
      </div>

      {/*<div className="table-wrap" style={{marginTop:12}}>
        <table>
          <thead>
            <tr>
              <th>Place / Transition</th>
              {transitions.map(t => <th key={t}>{t}</th>)}
            </tr>
          </thead>
          <tbody>
            {Object.entries(incidenceMatrix).map(([place, cols]) => (
              <tr key={place}>
                <td><strong>{place}</strong></td>
                {transitions.map(t => <td key={t}>{cols[t] || 0}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tag" style={{marginTop:8}}>Rappel: M(k+1) = M(k) + C · σ</p>*/}
    </div>
  );
};
export default MatrixDisplay;
