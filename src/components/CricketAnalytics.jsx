import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const PROFILES = {
  PANT: {
    attack: { val: 86.4, desc: 'Optimal aerial strike pathing attempted inside the first 12 deliveries faced.' },
    dev:    { val: 74.2, desc: 'Control percentage under positive wrist-spin drift matching extreme turn index.' },
    eff:    { val: 92.0, desc: 'Strike rotation rating on deep leg-side and sweep targeting models.' },
  },
  HEAD: {
    attack: { val: 91.8, desc: 'Unorthodox power-stance release rating against both off-spin and high seam delivery tracks.' },
    dev:    { val: 58.1, desc: 'High-drift defensive stability percentage under pressure from multi-directional spin.' },
    eff:    { val: 78.4, desc: 'Sweep placement conversion efficiency inside rapid powerplay field restrictions.' },
  },
}

const STATS = [
  { key: 'attack', label: 'MATCHUP ATTACK RATIO',       color: '#2563EB' },
  { key: 'dev',    label: 'SPIN DEVIATION MITIGATION',  color: '#D97706' },
  { key: 'eff',    label: 'TARGET ZONE EFFICIENCY',     color: '#10B981' },
]

const CricketAnalytics = () => {
  const { isDark }                  = useTheme()
  const [active, setActive]         = useState('PANT')
  const profile                     = PROFILES[active]

  const cardBg     = isDark ? '#141721' : '#ffffff'
  const cardBorder = isDark ? '#1F2937' : '#E2E8F0'
  const textMuted  = isDark ? '#9ca3af' : '#6b7280'

  return (
    <section className="space-y-6">

      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: cardBorder }}>
        <h2
          className="font-mono text-xs tracking-widest uppercase"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: '#D97706' }}
        >
          SYS_LOG // 03. Cricket Performance Modeling
        </h2>
        <h3
          className="font-bold text-3xl mt-1"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Spin Threat Mitigation Matrix
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ── Left Panel ── */}
        <div
          className="lg:col-span-4 rounded-2xl p-6 border flex flex-col justify-between"
          style={{ backgroundColor: cardBg, borderColor: cardBorder }}
        >
          <div className="space-y-4">
            <span
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md inline-block"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                backgroundColor: isDark ? 'rgba(37,99,235,0.12)' : '#dbeafe',
                color:           isDark ? '#93c5fd'              : '#1d4ed8',
              }}
            >
              PERFORMANCE BIOMETRICS
            </span>
            <h4
              className="font-bold text-2xl"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Strike Strategy Interface
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: textMuted }}>
              How top-order batters calibrate scoring risk profiles against high-rev left-arm
              orthodox and wrist spin. Toggle profiles to see simulated pitch friction metrics:
            </p>
          </div>

          {/* Profile Buttons */}
          <div className="space-y-2.5 my-6">
            {[
              { key: 'PANT', label: 'PROFILE A: RETURNING AGGRESSOR (PANT)' },
              { key: 'HEAD', label: 'PROFILE B: PACIFIC OVERSEAS SEED (HEAD)' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className="w-full text-left p-3 rounded-lg border text-xs font-bold transition-all flex justify-between items-center"
                style={{
                  fontFamily:      'JetBrains Mono, monospace',
                  borderColor:     active === key ? 'rgba(37,99,235,0.4)' : cardBorder,
                  backgroundColor: active === key ? 'rgba(37,99,235,0.06)' : 'transparent',
                  color:           active === key ? '#2563EB' : textMuted,
                }}
              >
                <span>{label}</span>
                <span>{active === key ? 'ACTIVE' : 'SELECT'}</span>
              </button>
            ))}
          </div>

          <p
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              color: textMuted,
            }}
          >
            DATA UPDATED: ICC CHAMPIONS TROPHY & WORLD CUP ALIGNMENT MATRIX
          </p>
        </div>

        {/* ── Stats Grid ── */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map(({ key, label, color }) => {
            const stat = profile[key]
            return (
              <div
                key={key}
                className="rounded-xl p-5 border flex flex-col justify-between"
                style={{ backgroundColor: cardBg, borderColor: cardBorder }}
              >
                <div>
                  <span
                    className="uppercase"
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '9px',
                      color: textMuted,
                    }}
                  >
                    {label}
                  </span>
                  <div
                    className="text-3xl font-bold my-2 transition-all duration-500"
                    style={{ fontFamily: 'Playfair Display, serif', color }}
                  >
                    {stat.val}%
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: textMuted }}>
                    {stat.desc}
                  </p>
                </div>

                {/* Progress Bar */}
                <div
                  className="mt-4 rounded-full overflow-hidden"
                  style={{
                    height: '6px',
                    backgroundColor: isDark ? '#1f2937' : '#e5e7eb',
                  }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${stat.val}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CricketAnalytics