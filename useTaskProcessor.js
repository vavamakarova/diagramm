import React, { useState } from 'react'

const PRESETS = [
  { label: 'DashScope (Alibaba)', url: 'https://dashscope.aliyuncs.com/compatible-mode', model: 'qwen-plus' },
  { label: 'OpenRouter', url: 'https://openrouter.ai/api', model: 'qwen/qwen-2.5-72b-instruct' },
  { label: 'Кастомный', url: '', model: '' },
]

export default function SettingsPanel({ config, onSave }) {
  const [local, setLocal] = useState(config)
  const [showKey, setShowKey] = useState(false)

  const set = (k, v) => setLocal(p => ({ ...p, [k]: v }))
  const isValid = local.baseUrl.trim() && local.apiKey.trim() && local.model.trim()
  const isConfigured = config.baseUrl && config.apiKey && config.model

  const applyPreset = (preset) => {
    if (preset.url) setLocal(p => ({ ...p, baseUrl: preset.url, model: preset.model }))
  }

  return (
    <div style={{
      padding: '14px 16px',
      borderBottom: '0.5px solid var(--color-border)',
      background: 'var(--color-surface-2)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--color-text-2)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          Настройки API
        </span>
        {isConfigured && (
          <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 99, background: '#E1F5EE', color: '#0F6E56', border: '1px solid #9FE1CB' }}>
            ✓ Настроено
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: 5, marginBottom: 8, flexWrap: 'wrap' }}>
        {PRESETS.map(p => (
          <button key={p.label} onClick={() => applyPreset(p)} style={{
            fontSize: 11, padding: '3px 8px',
            background: 'var(--color-surface)',
            border: '0.5px solid var(--color-border-strong)',
            borderRadius: 99, color: 'var(--color-text-2)',
            cursor: 'pointer',
          }}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        <input
          value={local.baseUrl}
          onChange={e => set('baseUrl', e.target.value)}
          placeholder="Base URL (напр. https://dashscope.aliyuncs.com/compatible-mode)"
          style={{ width: '100%', padding: '7px 10px' }}
        />

        <div style={{ position: 'relative' }}>
          <input
            value={local.apiKey}
            onChange={e => set('apiKey', e.target.value)}
            type={showKey ? 'text' : 'password'}
            placeholder="API Key"
            style={{ width: '100%', padding: '7px 36px 7px 10px' }}
          />
          <button
            onClick={() => setShowKey(v => !v)}
            title={showKey ? 'Скрыть' : 'Показать'}
            style={{
              position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 15, color: 'var(--color-text-3)', padding: 0, lineHeight: 1,
            }}
          >
            {showKey ? '🙈' : '👁'}
          </button>
        </div>

        <input
          value={local.model}
          onChange={e => set('model', e.target.value)}
          placeholder="Модель (напр. qwen-plus, qwen-turbo, qwen-max)"
          style={{ width: '100%', padding: '7px 10px' }}
        />

        <button
          onClick={() => onSave(local)}
          disabled={!isValid}
          style={{
            padding: '7px 14px', fontSize: 13, fontWeight: 500,
            background: isValid ? 'var(--color-accent)' : 'var(--color-surface)',
            color: isValid ? '#fff' : 'var(--color-text-3)',
            border: isValid ? 'none' : '0.5px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            cursor: isValid ? 'pointer' : 'not-allowed',
            transition: 'background 0.15s',
          }}
        >
          Сохранить
        </button>
      </div>
    </div>
  )
}
