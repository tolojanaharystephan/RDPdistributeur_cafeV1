import React, { useState } from 'react';
import { Stage, Layer } from 'react-konva';
import { petriNetConfig } from './data/petriNetConfig';
import AnimatedToken from './components/PetriNet/AnimatedToken';
import PetriPlace from './components/PetriNet/PetriPlace';
import PetriTransition from './components/PetriNet/PetriTransition';
import PetriArc from './components/PetriNet/PetriArc';
import MatrixDisplay from './components/PetriNet/MatrixDisplay';
import ControlPanel from './components/UI/ControlPanel';
import Legend from './components/UI/Legend';
import './App.css';

const App = () => {
  const [marking, setMarking] = useState(petriNetConfig.initialMarking);
  const [animations, setAnimations] = useState([]);
  
  const [history, setHistory] = useState([]);

  const isTransitionEnabled = (transitionId) => {
    const transition = petriNetConfig.transitions[transitionId];
    for (const placeId in transition.effect) {
      const delta = transition.effect[placeId];
      if (delta < 0 && (marking[placeId] ?? 0) < Math.abs(delta)) return false;
    }
    return true;
  };

  const fireTransition = (transitionId) => {
    if (!isTransitionEnabled(transitionId)) return;
    const transition = petriNetConfig.transitions[transitionId];

    // Build animations for consumption
    const consuming = [];
    Object.entries(transition.effect).forEach(([placeId, delta]) => {
      if (delta < 0) for (let i=0;i<Math.abs(delta);i++) {
        consuming.push({
          id: `c-${transitionId}-${placeId}-${Date.now()}-${i}`,
          from: petriNetConfig.places[placeId],
          to: petriNetConfig.transitions[transitionId],
          status: 'consuming'
        });
      }
    });
    setAnimations(prev => [...prev, ...consuming]);

    // After consume animation, update marking and animate production
    setTimeout(() => {
      const newMarking = { ...marking };
      Object.entries(transition.effect).forEach(([placeId, delta]) => {
        newMarking[placeId] = (newMarking[placeId] ?? 0) + delta;
      });
      setMarking(newMarking);
      setHistory(prev => [...prev, { transition: transitionId, marking }]);

      const producing = [];
      Object.entries(transition.effect).forEach(([placeId, delta]) => {
        if (delta > 0) for (let i=0;i<delta;i++) {
          producing.push({
            id: `p-${transitionId}-${placeId}-${Date.now()}-${i}`,
            from: petriNetConfig.transitions[transitionId],
            to: petriNetConfig.places[placeId],
            status: 'producing'
          });
        }
      });
      setAnimations(prev => [...prev, ...producing]);

      setTimeout(() => setAnimations([]), 800);
    }, 650);
  };

  const resetNetwork = () => {
    setMarking(petriNetConfig.initialMarking);
    setAnimations([]);
    setHistory([]);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Simulateur de Réseau de Petri — Distributeur de Café</h1>
      <div className="main-content">
        <div className="petri-net-container">
          <Stage width={820} height={580}>
            <Layer>
              {Object.values(petriNetConfig.arcs).map((arc, idx) => (
                <PetriArc key={`arc-${idx}`}
                  from={petriNetConfig.places[arc.from] || petriNetConfig.transitions[arc.from]}
                  to={petriNetConfig.places[arc.to] || petriNetConfig.transitions[arc.to]}
                />
              ))}
              {Object.entries(petriNetConfig.places).map(([id, p]) => (
                <PetriPlace key={id} id={id} x={p.x} y={p.y} tokens={marking[id] ?? 0} label={p.label} />
              ))}
              {Object.entries(petriNetConfig.transitions).map(([id, t]) => (
                <PetriTransition key={id} id={id} x={t.x} y={t.y} enabled={isTransitionEnabled(id)} onClick={() => fireTransition(id)} label={t.label} />
              ))}
              {animations.map(a => (
                <AnimatedToken key={a.id} from={a.from} to={a.to} status={a.status} />
              ))}
            </Layer>
          </Stage>
        </div>
        <div className="control-panel">
          <ControlPanel
            transitions={petriNetConfig.transitions}
            onFireTransition={fireTransition}
            onReset={resetNetwork}
            isTransitionEnabled={isTransitionEnabled}
          />
          <MatrixDisplay marking={marking} incidenceMatrix={petriNetConfig.incidenceMatrix} />
          <Legend />
        </div>
      </div>
    </div>
  );
};
export default App;
