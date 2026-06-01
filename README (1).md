import React, { useState, useEffect } from 'react'
import { StatusBadge, Spinner, STATUS_META } from './components'
import { getDiagramUrl } from './render'

export default function DiagramViewer({ task }) {
  const [imgError, setImgError] = useState(false)
  const [copied, setCopied] = useState(false)
  const [tab, setTab] = useState('preview') // 'preview' | 'source'

  useEffect(() => {
    setImgError(false)
    setTab('preview')
  }, [task?.id])

  if (!task) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-3)', gap: 14 }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.4">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
        <p style={{ fontSize: 13 }}>Выберите задачу или создайте новую</p>
      </div>
    )
  }

  const copySource = async () => {
    try {
      await navigator.clipboard.writeText(task.diagram_source || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback — select text
    }
  }

  const diagramUrl = getDiagramUrl(task.diagram_source, task.notation, task.format)

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{
        padding: '11px 20px',
        borderBottom: '0.5px solid var(--color-border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
        flexShrink: 0,
      }}>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <p style={{
            margin: 0, fontSize: 13, fontWeight: 500, color: 'var(--color-text)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {task.description}
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
            <StatusBadge status={task.status} />
            <span style={{ fontSize: 11, color: 'var(--color-text-3)', fontFamily: 'var(--font-mono)' }}>
              {task.id.slice(0, 8)}…
            </span>
          </div>
        </div>
        {task.status === 'completed' && (
          <button
            onClick={copySource}
            style={{
              fontSize: 12, padding: '5px 12px',
              background: 'none',
              border: '0.5px solid var(--color-border-strong)',
              borderRadius: 'var(--radius-md)',
              color: copied ? 'var(--color-success)' : 'var(--color-text-2)',
              transition: 'color 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            {copied ? '✓ Скопировано' : 'Копировать код'}
          </button>
        )}
      </div>

      {/* Tabs (only when completed) */}
      {task.status === 'completed' && (
        <div style={{ display: 'flex', borderBottom: '0.5px solid var(--color-border)', flexShrink: 0 }}>
          {['preview', 'source'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '8px 18px', fontSize: 12, fontWeight: tab === t ? 500 : 400,
              background: 'none', border: 'none',
              borderBottom: tab === t ? '2px solid var(--color-accent)' : '2px solid transparent',
              color: tab === t ? 'var(--color-accent)' : 'var(--color-text-2)',
              cursor: 'pointer',
              marginBottom: -1,
            }}>
              {t === 'preview' ? 'Предпросмотр' : 'Исходный код'}
            </button>
          ))}
        </div>
      )}

      {/* Body */}
      <div style={{ flex: 1, overflow: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Error state */}
        {task.status === 'failed' && (
          <div style={{
            padding: '12px 16px', background: 'var(--color-error-light)',
            border: '0.5px solid #F09595', borderRadius: 'var(--radius-md)',
            color: 'var(--color-error)', fontSize: 13,
          }}>
            <strong>Ошибка:</strong> {task.error_message || 'Неизвестная ошибка'}
          </div>
        )}

        {/* Processing state */}
        {task.status !== 'completed' && task.status !== 'failed' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '60px 0' }}>
            <Spinner size={32} />
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: 0, fontWeight: 500, color: 'var(--color-text)', fontSize: 14 }}>
                {STATUS_META[task.status]?.label ?? 'Обработка'}…
              </p>
              <p style={{ margin: '5px 0 0', fontSize: 12, color: 'var(--color-text-3)' }}>
                Это может занять несколько секунд
              </p>
            </div>
          </div>
        )}

        {/* Preview tab */}
        {task.status === 'completed' && tab === 'preview' && (
          <>
            {diagramUrl && !imgError ? (
              <div style={{
                border: '0.5px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: 160,
              }}>
                <img
                  src={diagramUrl}
                  alt="Диаграмма последовательности"
                  style={{ maxWidth: '100%', display: 'block' }}
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              <div style={{
                padding: '14px 16px', background: 'var(--color-warning-light)',
                border: '0.5px solid #FAC775', borderRadius: 'var(--radius-md)',
                fontSize: 13, color: 'var(--color-warning)',
              }}>
                Внешний рендерер не отвечает — перейдите на вкладку «Исходный код» и вставьте его на{' '}
                <a href="https://www.plantuml.com/plantuml/uml/" target="_blank" rel="noreferrer"
                  style={{ color: 'inherit' }}>plantuml.com</a>
                {' '}или{' '}
                <a href="https://mermaid.live" target="_blank" rel="noreferrer"
                  style={{ color: 'inherit' }}>mermaid.live</a>
              </div>
            )}

            <MetaGrid task={task} />
          </>
        )}

        {/* Source tab */}
        {task.status === 'completed' && tab === 'source' && (
          <>
            <pre style={{
              margin: 0, padding: '14px 16px',
              background: 'var(--color-surface-2)',
              border: '0.5px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: 12, lineHeight: 1.65,
              color: 'var(--color-text)',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              overflow: 'auto',
            }}>
              {task.diagram_source}
            </pre>
            <MetaGrid task={task} />
          </>
        )}
      </div>
    </div>
  )
}

function MetaGrid({ task }) {
  const items = [
    ['Нотация', task.notation.toUpperCase()],
    ['Формат', task.format.toUpperCase()],
    ['Создана', new Date(task.created_at).toLocaleString('ru-RU')],
    ['Завершена', task.completed_at ? new Date(task.completed_at).toLocaleString('ru-RU') : '—'],
  ]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {items.map(([label, val]) => (
        <div key={label} style={{ padding: '9px 12px', background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ margin: 0, fontSize: 10, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
          <p style={{ margin: '3px 0 0', fontSize: 13, fontWeight: 500, color: 'var(--color-text)' }}>{val}</p>
        </div>
      ))}
    </div>
  )
}
