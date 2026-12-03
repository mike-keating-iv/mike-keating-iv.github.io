import React from 'react';

// Illustrative mass-balance Sankey for the traceability project card.
// All values are made up and only show the shape of the workflow.
const NODES = [
  { id: 'textile', label: 'Textile waste', col: 0 },
  { id: 'bottle', label: 'Bottle flake', col: 0 },
  { id: 'depoly', label: 'Depolymerization', col: 1 },
  { id: 'repoly', label: 'Repolymerization', col: 2 },
  { id: 'loss1', label: 'Process loss', col: 2, loss: true },
  { id: 'yarn', label: 'Yarn production', col: 3 },
  { id: 'offspec', label: 'Off-spec', col: 3, loss: true },
  { id: 'apparel', label: 'Apparel', col: 4 },
  { id: 'home', label: 'Home textiles', col: 4 },
  { id: 'trim', label: 'Yarn waste', col: 4, loss: true }
];

const LINKS = [
  { from: 'textile', to: 'depoly', value: 60 },
  { from: 'bottle', to: 'depoly', value: 40 },
  { from: 'depoly', to: 'repoly', value: 88 },
  { from: 'depoly', to: 'loss1', value: 12 },
  { from: 'repoly', to: 'yarn', value: 84 },
  { from: 'repoly', to: 'offspec', value: 4 },
  { from: 'yarn', to: 'apparel', value: 50 },
  { from: 'yarn', to: 'home', value: 30 },
  { from: 'yarn', to: 'trim', value: 4 }
];

const COLORS = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6'];
const LOSS_COLOR = '#95a5a6';

const WIDTH = 520;
const HEIGHT = 200;
const NODE_W = 8;
const GAP = 10;
const SCALE = 1.6; // px per unit of mass
const COLS = 5;

function layout() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, { ...n, in: 0, out: 0 }]));
  LINKS.forEach((l) => {
    byId[l.from].out += l.value;
    byId[l.to].in += l.value;
  });

  const colX = (c) => 10 + (c * (WIDTH - 20 - NODE_W)) / (COLS - 1);
  for (let c = 0; c < COLS; c += 1) {
    const colNodes = NODES.filter((n) => n.col === c).map((n) => byId[n.id]);
    let y = 6;
    colNodes.forEach((n) => {
      n.h = Math.max(n.in, n.out) * SCALE;
      n.x = colX(c);
      n.y = y;
      n.outY = y;
      n.inY = y;
      y += n.h + GAP;
    });
  }

  const paths = LINKS.map((l) => {
    const a = byId[l.from];
    const b = byId[l.to];
    const h = l.value * SCALE;
    const x0 = a.x + NODE_W;
    const x1 = b.x;
    const y0 = a.outY;
    const y1 = b.inY;
    a.outY += h;
    b.inY += h;
    const xm = (x0 + x1) / 2;
    const d = `M${x0},${y0} C${xm},${y0} ${xm},${y1} ${x1},${y1} L${x1},${y1 + h} C${xm},${y1 + h} ${xm},${y0 + h} ${x0},${y0 + h} Z`;
    return { d, color: b.loss ? LOSS_COLOR : COLORS[a.col], key: `${l.from}-${l.to}` };
  });

  return { nodes: Object.values(byId), paths };
}

const TraceabilitySankey = () => {
  const { nodes, paths } = layout();
  return (
    <svg
      className="traceability-sankey"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label="Illustrative Sankey diagram tracing feedstock through depolymerization, repolymerization, and yarn production to end applications, with losses at each step"
    >
      {paths.map((p) => (
        <path key={p.key} d={p.d} fill={p.color} fillOpacity="0.28" className="sankey-link" />
      ))}
      {nodes.map((n) => {
        const last = n.col === COLS - 1;
        return (
          <g key={n.id}>
            <rect x={n.x} y={n.y} width={NODE_W} height={n.h} fill={n.loss ? LOSS_COLOR : COLORS[n.col]} />
            <text
              x={last ? n.x - 4 : n.x + NODE_W + 4}
              y={n.y + n.h / 2}
              dominantBaseline="middle"
              textAnchor={last ? 'end' : 'start'}
              className={`sankey-label ${n.loss ? 'loss' : ''}`}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default TraceabilitySankey;
