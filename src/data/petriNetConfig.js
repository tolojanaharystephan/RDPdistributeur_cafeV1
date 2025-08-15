export const petriNetConfig = {
  places: {
    P1: { x: 200, y: 150, label: "En attente" },
    P2: { x: 400, y: 150, label: "Monnaie insérée" },
    P3: { x: 400, y: 300, label: "Ressources" },
    P4: { x: 600, y: 150, label: "Café prêt" },
    P5: { x: 400, y: 450, label: "Réappro" }
  },
  transitions: {
    T1: { x: 300, y: 150, label: "Insérer monnaie",
      effect: { P1: -1, P2: 1 } },
    T2: { x: 500, y: 150, label: "Préparer café",
      effect: { P2: -1, P3: -1, P4: 1 } },
    T3: { x: 500, y: 225, label: "Ress. manquantes",
      effect: { P2: -1, P5: 1 } },
    T4: { x: 700, y: 150, label: "Servir café",
      effect: { P4: -1, P1: 1 } },
    T5: { x: 500, y: 375, label: "Réapprovisionner",
      effect: { P5: -1, P3: 1 } }
  },
  arcs: {
    A1: { from: "P1", to: "T1", type: "place_to_transition" },
    A2: { from: "T1", to: "P2", type: "transition_to_place" },
    A3: { from: "P2", to: "T2", type: "place_to_transition" },
    A4: { from: "P3", to: "T2", type: "place_to_transition" },
    A5: { from: "T2", to: "P4", type: "transition_to_place" },
    A6: { from: "P2", to: "T3", type: "place_to_transition" },
    A7: { from: "T3", to: "P5", type: "transition_to_place" },
    A8: { from: "P4", to: "T4", type: "place_to_transition" },
    A9: { from: "T4", to: "P1", type: "transition_to_place" },
    A10:{ from: "P5", to: "T5", type: "place_to_transition" },
    A11:{ from: "T5", to: "P3", type: "transition_to_place" }
  },
  incidenceMatrix: {
    P1: { T1: -1, T4: 1 },
    P2: { T1: 1, T2: -1, T3: -1 },
    P3: { T2: -1, T5: 1 },
    P4: { T2: 1, T4: -1 },
    P5: { T3: 1, T5: -1 }
  },
  initialMarking: { P1: 1, P2: 0, P3: 1, P4: 0, P5: 0 }
};
