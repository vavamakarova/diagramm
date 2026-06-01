import React from 'react'

export const STATUS_META = {
  queued:     { label: 'В очереди',      color: '#5F5E5A', bg: '#F1EFE8', border: '#D3D1C7' },
  processing: { label: 'Обработка',      color: '#185FA5', bg: '#E6F1FB', border: '#B5D4F4' },
  generating: { label: 'Генерация кода', color: '#854F0B', bg: '#FAEEDA', border: '#FAC775' },
  rendering:  { label: 'Рендеринг',      color: '#3B6D11', bg: '#EAF3DE', border: '#C0DD97' },
  uploading:  { label: 'Сохранение',     color: '#0F6E56', bg: '#E1F5EE', border: '#9FE1CB' },
  completed:  { label: 'Готово',         color: '#0F6E56', bg: '#E1F5EE', border: '#9FE1CB' },
  failed:     { label: 'Ошибка',         color: '#A32D2D', bg: '#FCEBEB', border: '#F09595' },
}

export function StatusBadge({ status }) {
  const s = STATUS_META[status] || STATUS_META.queued
  return (
    <span style={{
      fontSize: 11, fontWeight: 500,
      padding: '2px 9px', borderRadius: 99,
      background: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap', flexShrink: 0,
    }}>
      {s.label}
    </span>
  )
}

const STEP_ORDER = ['queued', 'processing', 'generating', 'rendering', 'uploading', 'completed']

export function ProgressBar({ status }) {
  const idx = STEP_ORDER.indexOf(status)
  const pct = status === 'failed' ? 100
    : status === 'completed' ? 100
    : Math.round(((idx + 1) / STEP_ORDER.length) * 100)
  const color = status === 'failed' ? '#E24B4A'
    : status === 'completed' ? '#1D9E75'
    : '#378ADD'
  return (
    <div style={{ height: 2, background: 'var(--color-border)', borderRadius: 99, overflow: 'hidden', marginTop: 7 }}>
      <div style={{
        height: '100%', width: `${pct}%`,
        background: color, borderRadius: 99,
        transition: 'width 0.4s ease, background 0.3s',
      }} />
    </div>
  )
}

export function Spinner({ size = 18, color = '#378ADD' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      style={{ animation: 'spin 0.85s linear infinite', display: 'inline-block', flexShrink: 0 }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      <circle cx="12" cy="12" r="9" fill="none"
        stroke={color} strokeWidth="2.5"
        strokeDasharray="40 20" strokeLinecap="round" />
    </svg>
  )
}
