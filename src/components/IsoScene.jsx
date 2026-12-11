const W = 20;
const H = 10;
const Z = 20;

function projectIso(gx, gy, gz = 0) {
  return {
    cx: (gx - gy) * W,
    cy: (gx + gy) * H - gz * Z,
  };
}

function sortIso(cubes) {
  return [...cubes].sort((a, b) => a.gx + a.gy - (b.gx + b.gy) || a.gz - b.gz);
}

function IsoCube({ gx, gy, gz = 0, glow = false, scale = 1 }) {
  const { cx, cy } = projectIso(gx, gy, gz);
  const w = W * scale;
  const h = H * scale;
  const z = Z * scale;

  const topPts = `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;
  const leftPts = `${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + z} ${cx - w},${cy + z}`;
  const rightPts = `${cx},${cy + h} ${cx + w},${cy} ${cx + w},${cy + z} ${cx},${cy + h + z}`;

  return (
    <g stroke="rgba(11, 22, 54, 0.42)" strokeWidth="0.55" strokeLinejoin="round">
      <polygon points={leftPts} fill="#3158B8" />
      <polygon points={rightPts} fill="#224192" />
      <polygon points={topPts} fill="#DCE5FA" />
      {glow && <polygon points={topPts} fill="#00C6FF" className="sc-glow" stroke="none" />}
    </g>
  );
}

function PacketCube({ path, dur = '2.7s', begin = '0s', size = 6.5 }) {
  const w = size;
  const h = size * 0.5;
  const z = size;
  const topPts = `0,${-h} ${w},0 0,${h} ${-w},0`;
  const leftPts = `${-w},0 0,${h} 0,${h + z} ${-w},${z}`;
  const rightPts = `0,${h} ${w},0 ${w},${z} 0,${h + z}`;

  return (
    <g className="sc-packet" opacity="0">
      <polygon points={leftPts} fill="#1F8FE0" />
      <polygon points={rightPts} fill="#1468B8" />
      <polygon points={topPts} fill="#BFF1FF" />
      <animateMotion path={path} dur={dur} begin={begin} repeatCount="indefinite" />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.14;0.84;1"
        dur={dur}
        begin={begin}
        repeatCount="indefinite"
      />
    </g>
  );
}

function HubScene() {
  // Central 3-cube stack + surrounding satellite ring
  const satellites = [
    { gx: -2, gy: 0, delay: '0s' },
    { gx: 0, gy: -2, delay: '-0.4s' },
    { gx: -2, gy: 2, delay: '-0.8s' },
    { gx: 2, gy: -2, delay: '-1.2s' },
    { gx: 0, gy: 2, delay: '-1.6s' },
    { gx: 2, gy: 0, delay: '-2.0s' },
    { gx: 2, gy: 2, delay: '-2.4s' },
  ];

  const hubTop = projectIso(0, 0, 2);
  const allItems = [
    ...satellites.map((s) => ({ ...s, gz: 0, type: 'sat' })),
    { gx: 0, gy: 0, gz: 0, type: 'hub' },
    { gx: 0, gy: 0, gz: 1, type: 'hub' },
    { gx: 0, gy: 0, gz: 2, type: 'hub', glow: true },
  ];
  const sorted = sortIso(allItems);

  const packetPaths = satellites.map((s, idx) => {
    const p = projectIso(s.gx, s.gy, 0);
    return {
      d: `M ${p.cx} ${p.cy - 4} L ${hubTop.cx} ${hubTop.cy - 2}`,
      begin: `${(-idx * 0.37).toFixed(2)}s`,
    };
  });

  return (
    <svg viewBox="-116 -70 232 152" className="h-auto w-full overflow-visible" aria-hidden="true">
      {packetPaths.map((tr, i) => (
        <path key={`tr-${i}`} d={tr.d} className="sc-trace" />
      ))}

      {sorted.map((item) => {
        const key = `${item.gx}-${item.gy}-${item.gz}`;
        if (item.type === 'sat') {
          return (
            <g key={key} className="sc-bob" style={{ '--d': item.delay }}>
              <IsoCube gx={item.gx} gy={item.gy} gz={item.gz} />
            </g>
          );
        }
        return <IsoCube key={key} gx={item.gx} gy={item.gy} gz={item.gz} glow={item.glow} />;
      })}

      {packetPaths.map((tr, i) => (
        <PacketCube key={`pk-${i}`} path={tr.d} dur="2.6s" begin={tr.begin} size={6} />
      ))}
    </svg>
  );
}

function ClimbScene() {
  // 20-cube ascending 4-step staircase + climbing packet
  const cubes = [];
  const heights = [4, 3, 2, 1];
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 2; gy++) {
      for (let gz = 0; gz < heights[gx]; gz++) {
        cubes.push({
          gx,
          gy,
          gz,
          glow: gx === 0 && gy === 0 && gz === 3,
        });
      }
    }
  }
  const sorted = sortIso(cubes);
  // Hop trajectory along gy=0 lane from Step 1 (60,30) -> Step 2 (40,0) -> Step 3 (20,-30) -> Summit (0,-60)
  const hopPath = 'M 60 22 Q 50 -14 40 -8 Q 30 -44 20 -38 Q 10 -76 0 -68';

  return (
    <svg viewBox="-72 -92 172 168" className="h-auto w-full overflow-visible" aria-hidden="true">
      {sorted.map((c) => (
        <IsoCube key={`${c.gx}-${c.gy}-${c.gz}`} gx={c.gx} gy={c.gy} gz={c.gz} glow={c.glow} />
      ))}
      <path d={hopPath} className="sc-trace" />
      <PacketCube path={hopPath} dur="3.4s" begin="0s" size={8.5} />
    </svg>
  );
}

function BuildScene() {
  // 19-cube modular assembling pyramid
  const cubes = [];
  for (let gx = 0; gx < 3; gx++) {
    for (let gy = 0; gy < 3; gy++) {
      cubes.push({ gx, gy, gz: 0 });
    }
  }
  for (let gx = 0; gx < 2; gx++) {
    for (let gy = 0; gy < 2; gy++) {
      cubes.push({ gx, gy, gz: 1 });
    }
  }
  cubes.push({ gx: 2, gy: 0, gz: 1 });
  cubes.push({ gx: 0, gy: 2, gz: 1 });
  cubes.push({ gx: 0, gy: 0, gz: 2 });
  cubes.push({ gx: 1, gy: 0, gz: 2 });
  cubes.push({ gx: 0, gy: 1, gz: 2 });
  cubes.push({ gx: 0, gy: 0, gz: 3, glow: true });

  const sorted = sortIso(cubes);

  return (
    <svg viewBox="-82 -82 164 156" className="h-auto w-full overflow-visible" aria-hidden="true">
      {sorted.map((c, idx) => (
        <g
          key={`${c.gx}-${c.gy}-${c.gz}`}
          className="sc-drop"
          style={{ '--d': `${(idx * 0.08).toFixed(2)}s` }}
        >
          <IsoCube gx={c.gx} gy={c.gy} gz={c.gz} glow={c.glow} />
        </g>
      ))}
    </svg>
  );
}

function MessageScene() {
  // Dual endpoint towers + bridge + bidirectional overhead packet arcs
  const cubes = [
    // Connecting L-bridge at gz=0
    { gx: 1, gy: 3, gz: 0 },
    { gx: 2, gy: 3, gz: 0 },
    { gx: 3, gy: 3, gz: 0 },
    { gx: 3, gy: 2, gz: 0 },
    { gx: 3, gy: 1, gz: 0 },
    // Left tower at (0, 3) -> cx = -60, cy = 30
    { gx: 0, gy: 3, gz: 0 },
    { gx: 0, gy: 3, gz: 1 },
    { gx: 0, gy: 3, gz: 2, glow: true },
    // Right tower at (3, 0) -> cx = +60, cy = 30
    { gx: 3, gy: 0, gz: 0 },
    { gx: 3, gy: 0, gz: 1 },
    { gx: 3, gy: 0, gz: 2, glow: true },
  ];
  const sorted = sortIso(cubes);

  const arcOut = 'M -60 -16 Q 0 -96 60 -16';
  const arcBack = 'M 60 -16 Q 0 -58 -60 -16';

  return (
    <svg viewBox="-100 -86 200 184" className="h-auto w-full overflow-visible" aria-hidden="true">
      {sorted.map((c) => (
        <IsoCube key={`${c.gx}-${c.gy}-${c.gz}`} gx={c.gx} gy={c.gy} gz={c.gz} glow={c.glow} />
      ))}
      <path d={arcOut} className="sc-trace" />
      <path d={arcBack} className="sc-trace" />
      <PacketCube path={arcOut} dur="2.8s" begin="0s" size={7.8} />
      <PacketCube path={arcOut} dur="2.8s" begin="-1.4s" size={7.8} />
      <PacketCube path={arcBack} dur="2.8s" begin="-0.7s" size={6.4} />
    </svg>
  );
}

function JoinScene() {
  // Two interlocking architecture modules for Case Studies
  const groupA = sortIso([
    { gx: 0, gy: 0, gz: 0 },
    { gx: 0, gy: 1, gz: 0 },
    { gx: 0, gy: 2, gz: 0 },
    { gx: 0, gy: 0, gz: 1 },
    { gx: 0, gy: 1, gz: 1 },
    { gx: 0, gy: 2, gz: 1 },
    { gx: 1, gy: 2, gz: 0 },
  ]);

  const groupB = sortIso([
    { gx: 1, gy: 0, gz: 0 },
    { gx: 2, gy: 0, gz: 0 },
    { gx: 1, gy: 1, gz: 0 },
    { gx: 2, gy: 1, gz: 0 },
    { gx: 2, gy: 2, gz: 0 },
    { gx: 1, gy: 0, gz: 1 },
    { gx: 2, gy: 0, gz: 1 },
    { gx: 1, gy: 1, gz: 1 },
    { gx: 2, gy: 1, gz: 1 },
    { gx: 1, gy: 1, gz: 2, glow: true },
  ]);

  return (
    <svg viewBox="-108 -74 216 168" className="h-auto w-full overflow-visible" aria-hidden="true">
      <g className="sc-join-a">
        {groupA.map((c) => (
          <IsoCube key={`a-${c.gx}-${c.gy}-${c.gz}`} gx={c.gx} gy={c.gy} gz={c.gz} />
        ))}
      </g>
      <g className="sc-join-b">
        {groupB.map((c) => (
          <IsoCube key={`b-${c.gx}-${c.gy}-${c.gz}`} gx={c.gx} gy={c.gy} gz={c.gz} glow={c.glow} />
        ))}
      </g>
    </svg>
  );
}

export default function IsoScene({ variant = 'hub' }) {
  return (
    <div className="iso-wrap mx-auto w-full max-w-[240px] sm:max-w-[310px] lg:mx-0 lg:max-w-[420px] lg:justify-self-end">
      {variant === 'hub' && <HubScene />}
      {variant === 'climb' && <ClimbScene />}
      {variant === 'build' && <BuildScene />}
      {variant === 'message' && <MessageScene />}
      {variant === 'join' && <JoinScene />}
    </div>
  );
}
