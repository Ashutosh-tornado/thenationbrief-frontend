import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const TacticalConsole = () => {
  const { isDark } = useTheme()
  const logBoxRef = useRef(null)
  const [logs, setLogs] = useState([
    { time: '2026.06.04 20:33:01', color: '#6b7280', msg: 'INITIATING SECURE INTEGRATION PLATFORM...' },
    { time: '2026.06.04 20:33:14', color: '#4ade80', msg: 'SYS: Multi-channel strategic feed calibrated. Ready for signals...' },
  ])

  const cardBg     = isDark ? '#141721' : '#ffffff'
  const cardBorder = isDark ? '#1F2937' : '#E2E8F0'
  const textMuted  = isDark ? '#9ca3af' : '#6b7280'

  useEffect(() => {
    if (logBoxRef.current)
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight
  }, [logs])

  const addLog = (color, msg) => {
    const now = new Date()
    const time = now.toISOString().replace('T', ' ').substring(0, 19).replace(/-/g, '.')
    setLogs(prev => [...prev, { time, color, msg }])
  }

  const handleDispatch = (type) => {
    if (type === 'SATELLITE_DOWNLINK') {
      addLog('#38bdf8', 'DOWNLINK: GEO-STATIONARY ORBITAL TRANSIT LOCK SECURED // RESOLUTION 0.45m/px')
    } else if (type === 'STRATEGIC_RISK') {
      addLog('#eab308', 'ALERT: THREAT MATRIX ADVISORY: SEA LANES ALONG MALACCA REPORT CRITICAL CONGESTION LEVEL 8')
    } else if (type === 'NAVAL_TELEMETRY') {
      addLog('#4ade80', 'SYS: TRANSPONDER RADAR HANDSHAKE: SHIP-GRP DETECTED COORDINATES 12.5° N, 92.7° E')
    }
  }

  return (
    <section
      className="p-6 sm:p-8 rounded-2xl border relative overflow-hidden"
      style={{ backgroundColor: cardBg, borderColor: cardBorder }}
    >
      {/* Watermark */}
      <div
        className="absolute top-0 right-0 p-4 select-none opacity-20"
        style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#6b7280' }}
      >
        TACTICAL COMMS MODULE v2.4
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ── Left: Controls ── */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-1">
            <span
              className="font-bold uppercase tracking-wider text-xs block"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: '#2563EB' }}
            >
              TACTICAL SIMULATION CONSOLE
            </span>
            <h4
              className="font-bold text-2xl"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Live Intelligence Dispatcher
            </h4>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
            Interact directly with our threat network registry. Click the buttons below to trigger
            simulated satellite downlinks, strategic risk notifications, and naval logistics data
            into the telemetry console.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => handleDispatch('SATELLITE_DOWNLINK')}
              className="px-3.5 py-2 rounded-lg text-white font-bold text-xs transition-all hover:opacity-90 shadow-md"
              style={{ fontFamily: 'JetBrains Mono, monospace', backgroundColor: '#2563EB' }}
            >
              📡 DOWNLINK SYS
            </button>
            <button
              onClick={() => handleDispatch('STRATEGIC_RISK')}
              className="px-3.5 py-2 rounded-lg text-white font-bold text-xs transition-all hover:opacity-90 shadow-md"
              style={{ fontFamily: 'JetBrains Mono, monospace', backgroundColor: '#D97706' }}
            >
              ⚠️ STRAT ALERT
            </button>
            <button
              onClick={() => handleDispatch('NAVAL_TELEMETRY')}
              className="px-3.5 py-2 rounded-lg text-white font-bold text-xs transition-all hover:opacity-90 shadow-md"
              style={{ fontFamily: 'JetBrains Mono, monospace', backgroundColor: '#10B981' }}
            >
              🚢 NAVAL BEACON
            </button>
          </div>
        </div>

        {/* ── Right: Terminal ── */}
        <div
          className="lg:col-span-7 flex flex-col rounded-xl p-4 border relative"
          style={{
            backgroundColor: '#030712',
            borderColor: '#1F2937',
            height: '256px',
          }}
        >
          {/* Terminal Header */}
          <div
            className="flex justify-between items-center border-b border-gray-800 pb-2 mb-3 shrink-0"
          >
            <span
              className="uppercase"
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: '#6b7280' }}
            >
              SYS_TELEMETRY_LOGS
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
              <span
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: '#6b7280' }}
              >
                FEED STREAMING
              </span>
            </div>
          </div>

          {/* Log Entries */}
          <div
            ref={logBoxRef}
            className="flex-grow overflow-y-auto space-y-2 pr-1"
            style={{ scrollBehavior: 'smooth' }}
          >
            {logs.map((log, i) => (
              <div
                key={i}
                className="text-xs leading-relaxed"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: log.color }}
              >
                [{log.time}] {log.msg}
              </div>
            ))}
          </div>

          {/* Watermark */}
          <div
            className="absolute bottom-2 right-3 select-none"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#374151' }}
          >
            TNB SECURE LOG
          </div>
        </div>
      </div>
    </section>
  )
}

export default TacticalConsole