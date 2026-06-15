import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';

// ─── Webfonts ───────────────────────────────────────────────────────
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap';
if (typeof document !== 'undefined' && !document.getElementById('osd-webfont-ard')) {
  const link = document.createElement('link');
  link.id = 'osd-webfont-ard';
  link.rel = 'stylesheet';
  link.href = FONT_HREF;
  document.head.appendChild(link);
}

// ─── Design System ──────────────────────────────────────────────────
export const design: DesignSystem = {
  palette: { bg: '#0F111A', text: '#E2E8F0', accent: '#00FFA3' },
  fonts: {
    display: '"JetBrains Mono", monospace',
    body: '"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 36 },
  radius: 6,
};

// ─── Extra Palette ──────────────────────────────────────────────────
const accent2 = '#FACC15';
const muted = '#64748B';
const dimBorder = 'rgba(0,255,163,0.12)';
const borderMed = 'rgba(0,255,163,0.25)';
const neonGreen = '0 0 12px rgba(0,255,163,0.35)';
const neonYellow = '0 0 12px rgba(250,204,21,0.35)';

// ─── Base Styles ────────────────────────────────────────────────────
const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  position: 'relative' as const,
  overflow: 'hidden' as const,
};

const gridBg = {
  position: 'absolute' as const,
  inset: 0,
  backgroundImage: `
    linear-gradient(rgba(0,255,163,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,163,0.04) 1px, transparent 1px)
  `,
  backgroundSize: '60px 60px',
  pointerEvents: 'none' as const,
};

// ─── Helper Components ──────────────────────────────────────────────

const PageNum = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 32,
        right: 48,
        fontSize: 20,
        color: muted,
        fontFamily: 'var(--osd-font-display)',
        letterSpacing: '0.1em',
        zIndex: 2,
      }}
    >
      {String(current).padStart(2, '0')}/{String(total).padStart(2, '0')}
    </div>
  );
};

const Label = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 20,
      fontFamily: 'var(--osd-font-display)',
      color: 'var(--osd-accent)',
      letterSpacing: '0.25em',
      textTransform: 'uppercase' as const,
    }}
  >
    {children}
  </div>
);

const Title = ({ children, size = 72 }: { children: React.ReactNode; size?: number }) => (
  <h1
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: size,
      fontWeight: 800,
      color: 'var(--osd-text)',
      margin: 0,
      lineHeight: 1.2,
    }}
  >
    {children}
  </h1>
);

const Sub = ({ children, size = 32 }: { children: React.ReactNode; size?: number }) => (
  <p
    style={{
      fontSize: size,
      color: muted,
      lineHeight: 1.65,
      margin: 0,
      maxWidth: 1400,
    }}
  >
    {children}
  </p>
);

const AccentBlock = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div
    style={{
      background: 'rgba(0,255,163,0.06)',
      border: '1px solid rgba(0,255,163,0.2)',
      borderLeft: '3px solid var(--osd-accent)',
      padding: '20px 32px',
      fontSize: 28,
      color: 'var(--osd-text)',
      lineHeight: 1.6,
      ...style,
    }}
  >
    {children}
  </div>
);

const Divider = () => (
  <div
    style={{
      width: '100%',
      height: 1,
      background: 'linear-gradient(90deg, transparent, rgba(0,255,163,0.2), transparent)',
    }}
  />
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 1 — 从线性日志到版本化认知
// ═══════════════════════════════════════════════════════════════════
const P01: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'var(--osd-bg)', textAlign: 'center' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
      <Label>Internal Survey Memo / 2026-06-15</Label>
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 108,
          fontWeight: 800,
          color: 'var(--osd-text)',
          margin: '16px 0',
          lineHeight: 1.1,
        }}
      >
        从线性日志到版本化认知
      </h1>
      <p
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 38,
          color: muted,
          margin: '8px 0 0',
          lineHeight: 1.4,
          maxWidth: 1200,
        }}
      >
        From Linear Logs to Versioned Cognition
      </p>
      <div
        style={{
          marginTop: 48,
          maxWidth: 1100,
          fontSize: 32,
          color: 'var(--osd-text)',
          lineHeight: 1.6,
          opacity: 0.85,
        }}
      >
        Agent 的记录不该只是一串聊天历史，而应生活在一个可回放、可分叉、可合并的版本化认知世界里。
      </div>
      <div
        style={{
          marginTop: 40,
          display: 'flex',
          gap: 32,
          fontSize: 24,
          color: muted,
          fontFamily: 'var(--osd-font-display)',
        }}
      >
        <span>Tape</span>
        <span style={{ color: 'var(--osd-accent)' }}>+</span>
        <span>DeltaDB</span>
        <span style={{ color: 'var(--osd-accent)' }}>=</span>
        <span style={{ color: accent2 }}>Versioned Cognition</span>
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 2 — 五大模型
// ═══════════════════════════════════════════════════════════════════
const ModelCard = ({ icon, name, desc, glow }: { icon: string; name: string; desc: string; glow: string }) => (
  <div
    style={{
      background: 'rgba(15,17,26,0.9)',
      border: '1px solid',
      borderColor: glow === 'green' ? 'rgba(0,255,163,0.3)' : 'rgba(250,204,21,0.3)',
      borderRadius: 8,
      padding: '32px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      boxShadow: glow === 'green' ? neonGreen : neonYellow,
    }}
  >
    <div style={{ fontSize: 44 }}>{icon}</div>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 24,
        fontWeight: 700,
        color: glow === 'green' ? 'var(--osd-accent)' : accent2,
        textAlign: 'center',
      }}
    >
      {name}
    </div>
    <div style={{ fontSize: 20, color: muted, textAlign: 'center', lineHeight: 1.4 }}>{desc}</div>
  </div>
);

const P02: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Landscape</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={64}>终局不是变成 Git</Title>
        <div style={{ marginTop: 8, fontFamily: 'var(--osd-font-display)', fontSize: 40, color: muted }}>
          而是构建 Runtime 的控制平面
        </div>
      </div>
      <div
        style={{
          marginTop: 48,
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 28,
          flex: 1,
        }}
      >
        <ModelCard icon="📼" name="Tape" desc="事实模型" glow="green" />
        <ModelCard icon="🌿" name="Git" desc="拓扑模型" glow="green" />
        <ModelCard icon="🔄" name="Event Sourcing" desc="重放模型" glow="green" />
        <ModelCard icon="🔗" name="CRDT" desc="协作模型" glow="yellow" />
        <ModelCard icon="🔬" name="DeltaDB" desc="粒度模型" glow="yellow" />
      </div>
      <div
        style={{
          marginTop: 32,
          padding: '16px 24px',
          background: 'rgba(0,255,163,0.05)',
          border: '1px solid rgba(0,255,163,0.15)',
          borderRadius: 8,
          fontSize: 26,
          color: 'var(--osd-accent)',
          fontFamily: 'var(--osd-font-display)',
          textAlign: 'center',
        }}
      >
        五大模型 → Multi-agent Versioned Cognition Layer
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 3 — 阿喀琉斯之踵
// ═══════════════════════════════════════════════════════════════════
const ChaosItem = ({ text }: { text: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 16px',
      background: 'rgba(250,204,21,0.04)',
      borderLeft: `3px solid ${accent2}`,
      fontSize: 24,
      color: accent2,
      lineHeight: 1.4,
    }}
  >
    <span style={{ fontSize: 20, opacity: 0.7 }}>✕</span>
    {text}
  </div>
);

const LayerItem = ({ label, tag, desc }: { label: string; tag: string; desc: string }) => (
  <div style={{ padding: '14px 20px', background: 'rgba(0,255,163,0.05)', borderLeft: '3px solid var(--osd-accent)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>{label}</span>
      <span
        style={{
          fontSize: 16,
          fontFamily: 'var(--osd-font-display)',
          color: '#0F111A',
          background: 'var(--osd-accent)',
          padding: '2px 10px',
          borderRadius: 3,
          fontWeight: 700,
        }}
      >
        {tag}
      </span>
    </div>
    <div style={{ fontSize: 22, color: muted, lineHeight: 1.4 }}>{desc}</div>
  </div>
);

const P03: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Diagnosis</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>混淆了事实与状态</Title>
      </div>
      <div style={{ marginTop: 24, display: 'flex', gap: 40, flex: 1 }}>
        {/* Left — Chaos */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: accent2,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span style={{ fontSize: 32 }}>✕</span> L0 Transcript — 混乱的历史流
          </div>
          <ChaosItem text="只能回答&quot;说了什么&quot;" />
          <ChaosItem text="无法重建&quot;当时的状态&quot;" />
          <ChaosItem text="无法分叉&quot;另一种可能&quot;" />
          <ChaosItem text="事实与状态混为一谈" />
        </div>
        {/* Divider */}
        <div style={{ width: 1, background: 'linear-gradient(to bottom, transparent, rgba(0,255,163,0.3), transparent)' }} />
        {/* Right — Clean */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: 'var(--osd-accent)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span style={{ fontSize: 32 }}>✓</span> 正确的解耦
          </div>
          <LayerItem label="Fact" tag="原始事实" desc="不可变的事件记录" />
          <LayerItem label="State" tag="可重建状态" desc="从 Fact 派生的快照" />
          <LayerItem label="View" tag="任务视窗" desc="面向当前任务的投影" />
        </div>
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 4 — Tape 不可变性
// ═══════════════════════════════════════════════════════════════════
const TapeEntry = ({ label, accent }: { label: string; accent: string }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
}}
  >
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        border: `2px solid ${accent}`,
        background: 'var(--osd-bg)',
        boxShadow: `0 0 16px ${accent}40`,
      }}
    />
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, color: accent, fontWeight: 700 }}>{label}</div>
  </div>
);

const P04: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Foundation</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>Tape 重新定义了事实层的不可变性</Title>
      </div>
      <div style={{ marginTop: 24, fontSize: 28, color: muted, lineHeight: 1.5, maxWidth: 1400 }}>
        Append-only Tape — 一条贯穿 Agent 生命周期的不可变记录带
      </div>

      {/* Tape visualization */}
      <div style={{ marginTop: 48, position: 'relative', height: 260 }}>
        {/* Glowing tape line */}
        <div
          style={{
            position: 'absolute',
            top: 26,
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(90deg, transparent, var(--osd-accent), var(--osd-accent), transparent)',
            boxShadow: '0 0 20px rgba(0,255,163,0.4)',
          }}
        />
        {/* Entries */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            padding: '0 40px',
          }}
        >
          <TapeEntry label="Entry" accent="var(--osd-accent)" />
          <TapeEntry label="Entry" accent="var(--osd-accent)" />
          <TapeEntry label="Anchor" accent={accent2} />
          <TapeEntry label="Entry" accent="var(--osd-accent)" />
          <TapeEntry label="View" accent="#818CF8" />
          <TapeEntry label="Anchor" accent={accent2} />
          <TapeEntry label="Entry" accent="var(--osd-accent)" />
        </div>
        {/* Legend */}
        <div
          style={{
            marginTop: 48,
            display: 'flex',
            justifyContent: 'center',
            gap: 48,
            fontSize: 22,
            color: muted,
          }}
        >
          <span>
            <span style={{ color: 'var(--osd-accent)', fontWeight: 600 }}>●</span> Entry — 原始事实
          </span>
          <span>
            <span style={{ color: accent2, fontWeight: 600 }}>●</span> Anchor — 检查点
          </span>
          <span>
            <span style={{ color: '#818CF8', fontWeight: 600 }}>●</span> View — 任务投影
          </span>
        </div>
      </div>

      {/* Invariants */}
      <div style={{ marginTop: 40, display: 'flex', gap: 32 }}>
        <AccentBlock style={{ flex: 1 }}>历史绝不被覆盖</AccentBlock>
        <AccentBlock style={{ flex: 1 }}>派生物绝不取代原始事实</AccentBlock>
        <AccentBlock style={{ flex: 1 }}>上下文是动态构建的</AccentBlock>
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 5 — Bub 闭环
// ═══════════════════════════════════════════════════════════════════
const CycleNode = ({ label, x, y, accent }: { label: string; x: number; y: number; accent: string }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 70,
      top: y - 28,
      width: 140,
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--osd-bg)',
      border: `2px solid ${accent}`,
      borderRadius: 8,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 20,
      fontWeight: 700,
      color: accent,
      boxShadow: `0 0 16px ${accent}40`,
      zIndex: 2,
      textAlign: 'center',
      lineHeight: 1.2,
    }}
  >
    {label}
  </div>
);

const P05: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Runtime</Label>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'baseline', gap: 24 }}>
        <Title size={56}>Bub 验证了 Tape 驱动运行时</Title>
        <span style={{ fontSize: 28, color: muted }}>Hook-first · Tape-driven · Channel-agnostic</span>
      </div>

      {/* Circular flow */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 460, height: 460 }}>
          {/* Circle outline */}
          <div
            style={{
              position: 'absolute',
              inset: 20,
              borderRadius: '50%',
              border: `2px dashed rgba(0,255,163,0.2)`,
            }}
          />
          {/* Center label */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--osd-accent)',
              textAlign: 'center',
              zIndex: 3,
            }}
          >
            Runtime
            <br />
            Loop
          </div>
          {/* Arrows (SVG) */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
            viewBox="0 0 460 460"
            fill="none"
          >
            <defs>
              <filter id="cycleGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0  0 1 0 0 0.63  0 0 0 0 0.4  0 0 0 0.5 0" result="glow" />
                <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Tape → State Projection (top-right) */}
            <path d="M 290 75 Q 380 75 385 160" stroke="var(--osd-accent)" strokeWidth="2" markerEnd="url(#arrowG)" opacity="0.7" filter="url(#cycleGlow)" />
            {/* State Projection → Prompt/View (right-bottom) */}
            <path d="M 385 210 Q 385 300 300 350" stroke="var(--osd-accent)" strokeWidth="2" markerEnd="url(#arrowG)" opacity="0.7" filter="url(#cycleGlow)" />
            {/* Prompt/View → Action (bottom-left) */}
            <path d="M 240 385 Q 160 400 100 330" stroke="var(--osd-accent)" strokeWidth="2" markerEnd="url(#arrowG)" opacity="0.7" filter="url(#cycleGlow)" />
            {/* Action → Tape (left-top) */}
            <path d="M 80 280 Q 60 180 140 100" stroke="var(--osd-accent)" strokeWidth="2" markerEnd="url(#arrowG)" opacity="0.7" filter="url(#cycleGlow)" />
            <defs>
              <marker id="arrowG" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--osd-accent)" />
              </marker>
            </defs>
          </svg>
          {/* Nodes */}
          <CycleNode label="Tape" x={230} y={50} accent="var(--osd-accent)" />
          <CycleNode label="State Projection" x={400} y={185} accent="var(--osd-accent)" />
          <CycleNode label="Prompt / View" x={230} y={410} accent={accent2} />
          <CycleNode label="Action" x={60} y={310} accent={accent2} />
        </div>
      </div>

      <div style={{ fontSize: 26, color: muted, textAlign: 'center', fontFamily: 'var(--osd-font-display)' }}>
        Tape → State Projection → Prompt/View → Action → Tape
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 6 — DAG 拓扑觉醒
// ═══════════════════════════════════════════════════════════════════
const TreeNode = ({ label, x, y, w, accent, borderOnly }: { label: string; x: number; y: number; w: number; accent: string; borderOnly?: boolean }) => (
  <div
    style={{
      position: 'absolute',
      left: x - w / 2,
      top: y,
      width: w,
      padding: '14px 0',
      textAlign: 'center',
      background: borderOnly ? 'transparent' : 'var(--osd-bg)',
      border: `2px solid ${accent}`,
      borderRadius: 8,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 22,
      fontWeight: 700,
      color: accent,
      boxShadow: `0 0 12px ${accent}30`,
      zIndex: 2,
    }}
  >
    {label}
  </div>
);

const P06: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Topology</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>线性日志的终结与 DAG 拓扑的觉醒</Title>
      </div>

      {/* Tree diagram */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 720, height: 420 }}>
          {/* SVG connectors */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
            viewBox="0 0 720 420"
            fill="none"
          >
            <defs>
              <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0  0 1 0 0 0.63  0 0 0 0 0.4  0 0 0 0.6 0" result="glow" />
                <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Root → Branch A */}
            <line x1="310" y1="52" x2="190" y2="158" stroke="var(--osd-accent)" strokeWidth="2" opacity="0.7" filter="url(#neonGlow)" />
            {/* Root → Branch B */}
            <line x1="410" y1="52" x2="530" y2="158" stroke="var(--osd-accent)" strokeWidth="2" opacity="0.7" filter="url(#neonGlow)" />
            {/* Branch A → Merge */}
            <line x1="190" y1="210" x2="330" y2="318" stroke="var(--osd-accent)" strokeWidth="2" opacity="0.7" filter="url(#neonGlow)" />
            {/* Branch B → Merge */}
            <line x1="530" y1="210" x2="390" y2="318" stroke="var(--osd-accent)" strokeWidth="2" opacity="0.7" filter="url(#neonGlow)" />
          </svg>
          {/* Nodes */}
          <TreeNode label="1 个任务主题" x={360} y={10} w={220} accent="var(--osd-accent)" />
          <TreeNode label="Branch A" x={190} y={160} w={160} accent={accent2} />
          <TreeNode label="Branch B" x={530} y={160} w={160} accent={accent2} />
          <TreeNode label="Merge" x={360} y={320} w={160} accent="var(--osd-accent)" />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 48, justifyContent: 'center', fontSize: 24, color: muted, fontFamily: 'var(--osd-font-display)' }}>
        <span>1 任务 = 1 DAG</span>
        <span style={{ color: 'var(--osd-accent)' }}>·</span>
        <span>1 Turn = 1 边界节点</span>
        <span style={{ color: 'var(--osd-accent)' }}>·</span>
        <span>引入 Snapshot · Parent · Branch · Merge</span>
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 7 — DeltaDB 细粒度身份
// ═══════════════════════════════════════════════════════════════════
const DeltaParticle = ({ x, y, size = 4 }: { x: number; y: number; size?: number }) => (
  <div
    style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'var(--osd-accent)',
      boxShadow: '0 0 6px rgba(0,255,163,0.4)',
    }}
  />
);

const BigNode = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 75,
      top: y - 40,
      width: 150,
      height: 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--osd-bg)',
      border: '2px solid rgba(0,255,163,0.4)',
      borderRadius: 10,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--osd-accent)',
      zIndex: 2,
    }}
  >
    {label}
  </div>
);

const P07: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Granularity</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>DeltaDB 补齐了最关键的细粒度身份</Title>
      </div>
      <div style={{ marginTop: 16, fontSize: 28, color: muted, lineHeight: 1.5 }}>
        捕捉每一次细微操作 (Operation-level identity)，赋予稳定 ID
      </div>

      {/* Macro zoom diagram */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            position: 'relative',
            width: 900,
            height: 320,
            border: '1px solid rgba(0,255,163,0.15)',
            borderRadius: 12,
            background: 'rgba(0,255,163,0.02)',
          }}
        >
          {/* Connection lines */}
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 160,
              right: 160,
              height: 2,
              background: 'linear-gradient(90deg, var(--osd-accent), rgba(0,255,163,0.3), var(--osd-accent), rgba(0,255,163,0.3), var(--osd-accent))',
              boxShadow: '0 0 12px rgba(0,255,163,0.25)',
            }}
          />
          {/* Delta particles — cluster 1 */}
          <DeltaParticle x={210} y={148} size={5} />
          <DeltaParticle x={230} y={165} size={4} />
          <DeltaParticle x={250} y={152} size={6} />
          <DeltaParticle x={270} y={170} size={4} />
          <DeltaParticle x={220} y={175} size={3} />
          <DeltaParticle x={245} y={158} size={5} />
          <DeltaParticle x={260} y={180} size={3} />
          <DeltaParticle x={235} y={145} size={4} />
          {/* Cluster 2 */}
          <DeltaParticle x={540} y={150} size={5} />
          <DeltaParticle x={560} y={168} size={4} />
          <DeltaParticle x={580} y={155} size={6} />
          <DeltaParticle x={600} y={172} size={4} />
          <DeltaParticle x={550} y={178} size={3} />
          <DeltaParticle x={575} y={160} size={5} />
          <DeltaParticle x={590} y={145} size={4} />
          <DeltaParticle x={565} y={182} size={3} />
          {/* Big nodes */}
          <BigNode x={130} y={160} label="Event A" />
          <BigNode x={450} y={160} label="Event B" />
          <BigNode x={770} y={160} label="Event C" />
          {/* Zoom label */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 16,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 18,
              color: 'var(--osd-accent)',
              opacity: 0.6,
            }}
          >
            ▲ MACRO ZOOM
          </div>
        </div>
      </div>

      <div style={{ fontSize: 26, color: 'var(--osd-accent)', textAlign: 'center', fontFamily: 'var(--osd-font-display)' }}>
        Agent record: Event log → 致密的 Delta graph
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 8 — 共版本化
// ═══════════════════════════════════════════════════════════════════
const ConvItem = ({ time, text }: { time: string; text: string }) => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, color: 'var(--osd-accent)', opacity: 0.6, whiteSpace: 'nowrap' }}>{time}</span>
    <span style={{ fontSize: 22, color: 'var(--osd-text)', lineHeight: 1.4 }}>{text}</span>
  </div>
);

const FileItem = ({ name, status }: { name: string; status: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 16px', background: 'rgba(0,255,163,0.04)', borderRadius: 4 }}>
    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, color: 'var(--osd-text)' }}>{name}</span>
    <span style={{ fontSize: 18, color: 'var(--osd-accent)', fontFamily: 'var(--osd-font-display)' }}>{status}</span>
  </div>
);

const AnchorDot = ({ label, color }: { label: string; color: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: color, boxShadow: `0 0 10px ${color}60` }} />
    <span style={{ fontSize: 16, color: muted, fontFamily: 'var(--osd-font-display)' }}>{label}</span>
  </div>
);

const P08: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Co-versioning</Label>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <Title size={56}>对话与工作区的共版本化</Title>
      </div>

      <div style={{ marginTop: 32, display: 'flex', gap: 48, flex: 1 }}>
        {/* Left — Conversation */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)', textAlign: 'center', padding: '12px 0', borderBottom: '1px solid rgba(0,255,163,0.2)' }}>
            Conversation Tape
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '0 16px' }}>
            <ConvItem time="T+0" text="用户描述需求" />
            <ConvItem time="T+1" text="Agent 分析并规划" />
            <ConvItem time="T+2" text="生成 auth.ts" />
            <ConvItem time="T+3" text="生成 middleware.ts" />
            <ConvItem time="T+4" text="用户反馈修改" />
          </div>
        </div>

        {/* Center — Anchor connections */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', padding: '40px 0', gap: 12 }}>
          <AnchorDot label="Anchor" color="var(--osd-accent)" />
          <div style={{ width: 2, flex: 1, background: 'linear-gradient(to bottom, var(--osd-accent), rgba(0,255,163,0.2))' }} />
          <AnchorDot label="Anchor" color={accent2} />
          <div style={{ width: 2, flex: 1, background: `linear-gradient(to bottom, ${accent2}, rgba(250,204,21,0.2))` }} />
          <AnchorDot label="Anchor" color="var(--osd-accent)" />
        </div>

        {/* Right — Worktree */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: accent2, textAlign: 'center', padding: '12px 0', borderBottom: `1px solid rgba(250,204,21,0.2)` }}>
            Worktree Snapshot
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '0 16px' }}>
            <FileItem name="src/auth.ts" status="created" />
            <FileItem name="src/middleware.ts" status="created" />
            <FileItem name="src/routes.ts" status="modified" />
            <FileItem name="tests/auth.test.ts" status="created" />
            <FileItem name="package.json" status="modified" />
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16, fontSize: 26, color: muted, textAlign: 'center' }}>
        从历史对话可跳转到当时生成的代码，从代码可反查对话脉络
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 9 — 双重引擎
// ═══════════════════════════════════════════════════════════════════
const EngineCard = ({
  tag,
  title,
  icon,
  items,
  accent,
}: {
  tag: string;
  title: string;
  icon: string;
  items: string[];
  accent: string;
}) => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      border: `1px solid ${accent}40`,
      borderRadius: 10,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        padding: '20px 32px',
        background: `${accent}10`,
        borderBottom: `1px solid ${accent}30`,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <span style={{ fontSize: 40 }}>{icon}</span>
      <div>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, color: accent, letterSpacing: '0.15em' }}>{tag}</div>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: 'var(--osd-text)' }}>{title}</div>
      </div>
    </div>
    <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <span style={{ color: accent, fontSize: 20, marginTop: 2 }}>▸</span>
          <span style={{ fontSize: 24, color: 'var(--osd-text)', lineHeight: 1.5 }}>{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const P09: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Engines</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>重放与多路协作的双重引擎</Title>
      </div>

      <div style={{ marginTop: 40, display: 'flex', gap: 48, flex: 1 }}>
        <EngineCard
          tag="ENGINE A"
          title="Event Sourcing"
          icon="⏪"
          items={['时间穿梭 / 状态重放', 'State(n) = reduce(State(0), Event[0..n])', '任意时间点的快照恢复', '审计追踪与回溯分析']}
          accent="var(--osd-accent)"
        />
        <div style={{ width: 1, background: 'linear-gradient(to bottom, transparent, rgba(0,255,163,0.2), transparent)' }} />
        <EngineCard
          tag="ENGINE B"
          title="CRDT"
          icon="🔀"
          items={['多 Agent 无冲突协作', '可交换、可结合的合并操作', '离线编辑与最终一致性', '分支级并发与自动合并']}
          accent={accent2}
        />
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 10 — 五层演进 (L0-L2)
// ═══════════════════════════════════════════════════════════════════
const LevelBlock = ({
  level,
  title,
  desc,
  formula,
  borderColor,
  bgOpacity,
}: {
  level: string;
  title: string;
  desc: string;
  formula?: string;
  borderColor: string;
  bgOpacity: number;
}) => (
  <div
    style={{
      display: 'flex',
      gap: 32,
      padding: '20px 32px',
      background: `rgba(0,255,163,${bgOpacity})`,
      border: `1px solid ${borderColor}`,
      borderRadius: 8,
      alignItems: 'flex-start',
    }}
  >
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 42,
        fontWeight: 800,
        color: borderColor,
        whiteSpace: 'nowrap',
        minWidth: 56,
      }}
    >
      {level}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: 'var(--osd-text)', marginBottom: 8 }}>
        {title}
      </div>
      <div style={{ fontSize: 22, color: muted, lineHeight: 1.5 }}>{desc}</div>
      {formula && (
        <div
          style={{
            marginTop: 8,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 20,
            color: 'var(--osd-accent)',
            background: 'rgba(0,255,163,0.06)',
            padding: '8px 14px',
            borderRadius: 4,
            display: 'inline-block',
          }}
        >
          {formula}
        </div>
      )}
    </div>
  </div>
);

const P10: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Evolution Model</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>Agent 记录的五层演进模型</Title>
      </div>
      <div style={{ marginTop: 16, fontSize: 26, color: muted }}>L0 — L2: 从原始日志到可重放状态</div>

      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 28, flex: 1 }}>
        <LevelBlock
          level="L0"
          title="Transcript"
          desc="原始聊天记录 — 只能回答&quot;说了什么&quot;"
          borderColor="rgba(100,116,139,0.4)"
          bgOpacity={0.02}
        />
        <LevelBlock
          level="L1"
          title="Append-only Tape"
          desc="不可变事实流 — 支持审计追踪，历史永不被覆盖"
          borderColor="rgba(0,255,163,0.25)"
          bgOpacity={0.04}
        />
        <LevelBlock
          level="L2"
          title="Replayable Tape"
          desc="可重放状态带 — 任意时间点的状态重建能力"
          formula="State(n+1) = reduce(State(n), Event(n))"
          borderColor="rgba(0,255,163,0.45)"
          bgOpacity={0.06}
        />
      </div>

      <div style={{ marginTop: 16, textAlign: 'center', fontFamily: 'var(--osd-font-display)', fontSize: 22, color: muted }}>
        ↕ 阶梯下半部分 · 由暗变亮
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 11 — 五层演进 (L3-L5)
// ═══════════════════════════════════════════════════════════════════
const P11: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Label>Evolution Model</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>Agent 记录的五层演进模型</Title>
      </div>
      <div style={{ marginTop: 16, fontSize: 26, color: muted }}>L3 — L5: 从分叉合并到多主体认知层</div>

      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 28, flex: 1 }}>
        <LevelBlock
          level="L3"
          title="Git-like Tape DAG"
          desc="分叉与合并 — 一个任务主题构成一个有向无环图"
          borderColor="#818CF8"
          bgOpacity={0.06}
        />
        <LevelBlock
          level="L4"
          title="Delta Tape"
          desc="细粒度变化图 — 每次操作都有稳定身份，致密的 Delta 粒度"
          borderColor={accent2}
          bgOpacity={0.06}
        />
        <LevelBlock
          level="L5"
          title="Multi-agent Versioned Cognition Layer"
          desc="多主体认知层 — 多 Agent 协作的版本化认知运行时控制平面"
          borderColor={accent2}
          bgOpacity={0.08}
        />
      </div>

      <div style={{ marginTop: 16, textAlign: 'center', fontFamily: 'var(--osd-font-display)', fontSize: 22, color: accent2 }}>
        ◆ 阶梯顶端 · 全息网络焦点
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 12 — 全栈架构与核心类型
// ═══════════════════════════════════════════════════════════════════
const ArchLayer = ({ label, desc, accent }: { label: string; desc: string; accent: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '10px 16px',
      background: 'rgba(0,255,163,0.03)',
      borderLeft: `3px solid ${accent}`,
    }}
  >
    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: accent, minWidth: 100 }}>{label}</span>
    <span style={{ fontSize: 20, color: muted }}>{desc}</span>
  </div>
);

const CodeBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,255,163,0.15)' }}>
    <div
      style={{
        padding: '10px 20px',
        background: 'rgba(0,255,163,0.08)',
        borderBottom: '1px solid rgba(0,255,163,0.15)',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 18,
        color: 'var(--osd-accent)',
        fontWeight: 700,
      }}
    >
      {title}
    </div>
    <pre
      style={{
        margin: 0,
        padding: '16px 20px',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 17,
        color: 'var(--osd-text)',
        lineHeight: 1.55,
        background: 'rgba(15,17,26,0.85)',
        overflow: 'hidden',
        flex: 1,
      }}
    >
      {children}
    </pre>
  </div>
);

const P12: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Architecture</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>全栈架构建议与核心数据类型</Title>
      </div>

      <div style={{ marginTop: 24, display: 'flex', gap: 32, flex: 1 }}>
        {/* Left — Architecture */}
        <div style={{ width: 360, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)', marginBottom: 8, padding: '0 8px' }}>
            层级结构
          </div>
          <ArchLayer label="Branch" desc="分支容器" accent={accent2} />
          <div style={{ textAlign: 'center', color: muted, fontSize: 18 }}>↓</div>
          <ArchLayer label="Tape" desc="不可变事实流" accent="var(--osd-accent)" />
          <div style={{ textAlign: 'center', color: muted, fontSize: 18 }}>↓</div>
          <ArchLayer label="Delta" desc="细粒度操作" accent="var(--osd-accent)" />
          <div style={{ textAlign: 'center', color: muted, fontSize: 18 }}>↓</div>
          <ArchLayer label="Projection" desc="状态投影" accent="#818CF8" />
          <div style={{ textAlign: 'center', color: muted, fontSize: 18 }}>↓</div>
          <ArchLayer label="View" desc="任务视窗" accent="#818CF8" />
        </div>

        {/* Right — Code */}
        <div style={{ flex: 1, display: 'flex', gap: 24 }}>
          <CodeBlock title="types.ts — Core">
            {`interface Event {
  id: string;
  type: string;
  payload: unknown;
  parentIds: string[];
  timestamp: number;
}

interface Delta {
  id: string;
  eventId: string;
  op: string;
  path: string;
  value: unknown;
}

type State = Record<string, unknown>;

interface Branch {
  name: string;
  head: string;
  tape: Event[];
}`}
          </CodeBlock>
        </div>
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 13 — 合并策略
// ═══════════════════════════════════════════════════════════════════
const PolicyCell = ({ entity, policy, icon }: { entity: string; policy: string; icon: string }) => (
  <div
    style={{
      padding: '24px 20px',
      background: 'rgba(0,255,163,0.03)',
      border: '1px solid rgba(0,255,163,0.15)',
      borderRadius: 8,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontSize: 32 }}>{icon}</span>
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>{entity}</span>
    </div>
    <div style={{ height: 1, background: 'rgba(0,255,163,0.1)' }} />
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, color: accent2, fontWeight: 600 }}>{policy}</div>
  </div>
);

const P13: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Merge Policy</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>AgentWorld 的复杂合并策略</Title>
      </div>
      <div style={{ marginTop: 16, fontSize: 26, color: muted }}>
        不同实体类型需要不同的合并语义
      </div>

      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28, flex: 1 }}>
        <PolicyCell entity="代码" policy="CRDT — 可交换可结合的无冲突合并" icon="💻" />
        <PolicyCell entity="计划" policy="Status lattice — 状态格上的最小上界" icon="📋" />
        <PolicyCell entity="评估" policy="聚合裁决 — 多数投票或加权共识" icon="⚖️" />
        <PolicyCell entity="权限" policy="最严胜出 — 保守策略，取最严格权限" icon="🔒" />
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 14 — 系统风险
// ═══════════════════════════════════════════════════════════════════
const RiskItem = ({ title, desc }: { title: string; desc: string }) => (
  <div style={{ padding: '16px 0' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: accent2, marginBottom: 8 }}>
      ⚠ {title}
    </div>
    <div style={{ fontSize: 24, color: 'var(--osd-text)', lineHeight: 1.5 }}>{desc}</div>
  </div>
);

const P14: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Risks</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>系统风险与工程边界</Title>
      </div>

      <div
        style={{
          marginTop: 32,
          flex: 1,
          border: `2px solid ${accent2}40`,
          borderRadius: 10,
          padding: '32px',
          background: `rgba(250,204,21,0.03)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 22,
            fontWeight: 700,
            color: accent2,
            letterSpacing: '0.15em',
            marginBottom: 16,
            paddingBottom: 16,
            borderBottom: `1px solid ${accent2}30`,
          }}
        >
          ⚡ RISK ASSESSMENT
        </div>
        <RiskItem title="DeltaDB 待验证" desc="细粒度操作追踪的性能与存储开销尚未在生产环境验证" />
        <Divider />
        <RiskItem title="重放的外部不确定性" desc="重放难点在于外部环境不可控 — API 变更、数据漂移、时序依赖" />
        <Divider />
        <RiskItem title="隐私与安全风险" desc="必须引入分支级 ACL 与 Tombstone 机制，确保敏感数据可被彻底擦除" />
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 15 — MVP 破局路径
// ═══════════════════════════════════════════════════════════════════
const StrategyBox = ({ label, desc, x, y }: { label: string; desc: string; x: number; y: number }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 480,
      padding: '20px 24px',
      background: 'var(--osd-bg)',
      border: '2px solid rgba(0,255,163,0.3)',
      borderRadius: 8,
      boxShadow: '0 0 8px rgba(0,255,163,0.2)',
      zIndex: 2,
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: 'var(--osd-accent)', marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 20, color: muted, lineHeight: 1.4 }}>{desc}</div>
  </div>
);

const P15: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>MVP</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>MVP 破局路径</Title>
      </div>
      <div style={{ marginTop: 16, fontSize: 28, color: muted }}>
        构建 Replayable Branchable Tape — 证明同一任务能从任意 Anchor 分叉
      </div>

      {/* Roadmap diagram */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 1100, height: 360 }}>
          {/* SVG arrows */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
            viewBox="0 0 1100 360"
            fill="none"
          >
            <defs>
              <marker id="arrowMvp" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
                <polygon points="0 0, 10 4, 0 8" fill="var(--osd-accent)" />
              </marker>
            </defs>
            <path d="M 330 135 Q 330 240 470 270" stroke="var(--osd-accent)" strokeWidth="2.5" markerEnd="url(#arrowMvp)" filter="url(#cycleGlow)" />
            <path d="M 770 135 Q 770 240 630 270" stroke="var(--osd-accent)" strokeWidth="2.5" markerEnd="url(#arrowMvp)" filter="url(#cycleGlow)" />
          </svg>

          {/* Strategy boxes */}
          <StrategyBox label="路线 A" desc="从 Anchor 分叉，跑策略 Alpha，录制完整 Tape" x={40} y={40} />
          <StrategyBox label="路线 B" desc="从同一 Anchor 分叉，跑策略 Beta，录制完整 Tape" x={580} y={40} />

          {/* MVP node */}
          <div
            style={{
              position: 'absolute',
              left: 370,
              top: 272,
              width: 360,
              padding: '20px 32px',
              background: 'rgba(0,255,163,0.08)',
              border: '2px solid var(--osd-accent)',
              borderRadius: 10,
              textAlign: 'center',
              boxShadow: neonGreen,
              zIndex: 2,
            }}
          >
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 800, color: 'var(--osd-accent)', marginBottom: 8 }}>
              ▸ MVP ◂
            </div>
            <div style={{ fontSize: 20, color: 'var(--osd-text)', lineHeight: 1.4 }}>
              比较差异 → 合并修正 → 验证分叉能力
            </div>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 26, color: 'var(--osd-accent)', textAlign: 'center', fontFamily: 'var(--osd-font-display)' }}>
        并行跑两条策略路线 → 比较差异 → 合并修正
      </div>
    </div>
    <PageNum />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 16 — Agent Delta Tape 公式
// ═══════════════════════════════════════════════════════════════════
const MatrixCell = ({ label, x, y }: { label: string; x: number; y: number }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 75,
      top: y - 35,
      width: 150,
      height: 70,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(0,255,163,0.06)',
      border: '1px solid rgba(0,255,163,0.3)',
      borderRadius: 8,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 18,
      fontWeight: 600,
      color: 'var(--osd-accent)',
      boxShadow: '0 0 10px rgba(0,255,163,0.2)',
      zIndex: 2,
      textAlign: 'center',
    }}
  >
    {label}
  </div>
);

const P16: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', background: 'var(--osd-bg)', padding: '80px 120px 64px' }}>
    <div style={gridBg} />
    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
      <Label>Formula</Label>
      <div style={{ marginTop: 16 }}>
        <Title size={56}>Agent Delta Tape — 未来的控制平面</Title>
      </div>

      <div style={{ marginTop: 32, display: 'flex', gap: 64, flex: 1 }}>
        {/* Left — Formula */}
        <div style={{ width: 520, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, color: 'var(--osd-accent)', fontWeight: 700, marginBottom: 12 }}>
            Agent Delta Tape =
          </div>
          <FormulaLine label="Append-only" />
          <Plus />
          <FormulaLine label="Replayable" />
          <Plus />
          <FormulaLine label="Branchable" />
          <Plus />
          <FormulaLine label="Addressable" />
          <Plus />
          <FormulaLine label="Collaborative" />
          <Plus />
          <FormulaLine label="Task-oriented" accent={accent2} />
        </div>

        {/* Right — Matrix */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 500, height: 400 }}>
            {/* Grid lines */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }} viewBox="0 0 500 400" fill="none">
              <defs>
                <filter id="matrixGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                  <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0  0 1 0 0 0.63  0 0 0 0 0.4  0 0 0 0.4 0" result="glow" />
                  <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              {/* Horizontal */}
              <line x1="90" y1="65" x2="410" y2="65" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
              <line x1="90" y1="200" x2="410" y2="200" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
              <line x1="90" y1="335" x2="410" y2="335" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
              {/* Vertical */}
              <line x1="100" y1="30" x2="100" y2="370" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
              <line x1="250" y1="30" x2="250" y2="370" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
              <line x1="400" y1="30" x2="400" y2="370" stroke="var(--osd-accent)" strokeWidth="1" opacity="0.25" filter="url(#matrixGlow)" />
            </svg>
            {/* Cells */}
            <MatrixCell label="Append" x={100} y={65} />
            <MatrixCell label="Replay" x={250} y={65} />
            <MatrixCell label="Branch" x={400} y={65} />
            <MatrixCell label="Address" x={100} y={200} />
            <MatrixCell label="Collab" x={250} y={200} />
            <MatrixCell label="Task" x={400} y={200} />
            <MatrixCell label="Control Plane" x={250} y={335} />
          </div>
        </div>
      </div>
    </div>
    <PageNum />
  </div>
);

// Formula helpers
const FormulaLine = ({ label, accent: a }: { label: string; accent?: string }) => (
  <div
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 34,
      fontWeight: 700,
      color: a || 'var(--osd-text)',
      paddingLeft: 20,
    }}
  >
    {label}
  </div>
);

const Plus = () => (
  <div
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 26,
      color: 'var(--osd-accent)',
      paddingLeft: 20,
      lineHeight: 1,
    }}
  >
    +
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// PAGE 17 — 结构即负熵
// ═══════════════════════════════════════════════════════════════════
const P17: Page = () => (
  <div
    style={{
      ...fill,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'var(--osd-bg)',
      textAlign: 'center',
    }}
  >
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 56,
        fontWeight: 700,
        color: 'var(--osd-text)',
        lineHeight: 1.8,
        maxWidth: 1000,
      }}
    >
      以结构看万物，结构是主体。
      <br />
      <span style={{ color: 'var(--osd-accent)' }}>问题是熵增，结构是负熵。</span>
    </div>
    <div
      style={{
        marginTop: 96,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 18,
        color: 'rgba(100,116,139,0.5)',
        letterSpacing: '0.4em',
      }}
    >
      INTERNAL SURVEY MEMO / 2026-06-15
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════════════════════════════
export const meta: SlideMeta = {
  title: 'Agent Record Evolution',
  createdAt: '2026-06-15T10:07:09.364Z',
};

export default [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P15, P16, P17] satisfies Page[];
