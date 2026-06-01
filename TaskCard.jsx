import React, { useState, useRef, useCallback } from 'react'
import SettingsPanel from './SettingsPanel'
import TaskCard from './TaskCard'
import DiagramViewer from './DiagramViewer'
import { Spinner } from './components'
import { useTaskProcessor } from './useTaskProcessor'

const EXAMPLES = [
  'Пользователь авторизуется в системе через JWT токен',
  'Процесс оформления заказа с оплатой и уведомлениями',
  'Микросервис получает задачу из очереди и сохраняет результат в S3',
  'OAuth 2.0 авторизация между клиентом, сервером и провайдером',
  'CI/CD пайплайн: push → build → test → deploy',
]

export default function App() {
  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [description, setDescription] = useState('')
  const [format, setFormat] = useState('svg')
  const [notation, setNotation] = useState('plantuml')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiConfig, setApiConfig] = useState({ baseUrl: '', apiKey: '', model: 'qwen-plus' })

  const configRef = useRef(apiConfig)
  configRef.current = apiConfig

  const { processTask } = useTaskProcessor(setTasks, setSelectedTask, configRef)

  const handleSubmit = useCallback(() => {
    const text = description.trim()
    if (!text) { setError('Введите описание задачи'); return }
    if (text.length > 10000) { setError('Описание не должно превышать 10 000 символов'); return }
    if (!apiConfig.baseUrl || !apiConfig.apiKey) { setError('Заполните настройки API и нажмите «Сохранить»'); return }
    setError('')
    setLoading(true)

    const task = {
      id: crypto.randomUUID(),
      description: text,
      format,
      notation,
      status: 'queued',
      created_at: new Date().toISOString(),
      completed_at: null,
      diagram_source: null,
      error_message: null,
    }

    setTasks(prev => [task, ...prev])
    setSelectedTask(task)
    setDescription('')
    setLoading(false)

    // small tick to let state settle before async work starts
    setTimeout(() => processTask(task.id, task.description, task.notation), 50)
  }, [description, format, notation, apiConfig, processTask])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>

      {/* Top bar */}
      <header style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 20px', height: 50, flexShrink: 0,
        background: 'var(--color-surface)',
        borderBottom: '0.5px solid var(--color-border)',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="4" height="4" rx="1" />
          <rect x="17" y="3" width="4" height="4" rx="1" />
          <rect x="10" y="17" width="4" height="4" rx="1" />
          <path d="M5 7v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7M12 13v4" />
        </svg>
        <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--color-text)' }}>
          Sequence Diagram Generator
        </span>
        <span style={{
          fontSize: 11, padding: '2px 8px', borderRadius: 99,
          background: 'var(--color-accent-light)', color: 'var(--color-accent)',
          border: '1px solid rgba(55,138,221,0.3)', marginLeft: 2,
        }}>
          Qwen
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--color-text-3)' }}>
          {tasks.length > 0 && `${tasks.length} ${pluralTasks(tasks.length)}`}
        </span>
      </header>

      {/* Main layout */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Sidebar */}
        <aside style={{
          width: 300, flexShrink: 0,
          borderRight: '0.5px solid var(--color-border)',
          background: 'var(--color-surface)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}>
          <SettingsPanel config={apiConfig} onSave={setApiConfig} />

          {/* Form */}
          <div style={{ padding: '14px 16px', borderBottom: '0.5px solid var(--color-border)', flexShrink: 0 }}>
            <textarea
              value={description}
              onChange={e => { setDescription(e.target.value); setError('') }}
              onKeyDown={handleKeyDown}
              placeholder="Опишите процесс или систему…"
              rows={4}
              style={{
                width: '100%', resize: 'none', padding: '9px 11px', fontSize: 13,
                lineHeight: 1.5, borderRadius: 'var(--radius-md)',
                border: error ? '1px solid var(--color-error)' : '0.5px solid var(--color-border-strong)',
                background: 'var(--color-surface)',
                boxSizing: 'border-box',
              }}
            />
            {error && (
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--color-error)' }}>{error}</p>
            )}
            <p style={{ margin: '4px 0 0', fontSize: 11, color: 'var(--color-text-3)', textAlign: 'right' }}>
              {description.length} / 10 000 · Ctrl+Enter для отправки
            </p>

            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <Field label="Нотация">
                <select value={notation} onChange={e => setNotation(e.target.value)} style={{ width: '100%', padding: '6px 8px' }}>
                  <option value="plantuml">PlantUML</option>
                  <option value="mermaid">Mermaid</option>
                </select>
              </Field>
              <Field label="Формат">
                <select value={format} onChange={e => setFormat(e.target.value)} style={{ width: '100%', padding: '6px 8px' }}>
                  <option value="svg">SVG</option>
                  <option value="png">PNG</option>
                </select>
              </Field>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading || !description.trim()}
              style={{
                width: '100%', marginTop: 10, padding: '9px 16px',
                fontSize: 13, fontWeight: 500,
                background: loading || !description.trim() ? 'var(--color-surface-2)' : 'var(--color-accent)',
                color: loading || !description.trim() ? 'var(--color-text-3)' : '#fff',
                border: 'none', borderRadius: 'var(--radius-md)',
                cursor: loading || !description.trim() ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.15s',
              }}
            >
              {loading ? <><Spinner size={14} color="#999" /> Создание…</> : 'Создать диаграмму'}
            </button>
          </div>

          {/* Task list */}
          <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
            {tasks.length === 0 ? (
              <div>
                <p style={{ fontSize: 10, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
                  Примеры
                </p>
                {EXAMPLES.map((ex, i) => (
                  <button key={i} onClick={() => setDescription(ex)} style={{
                    display: 'block', width: '100%', textAlign: 'left', marginBottom: 5,
                    padding: '8px 10px', fontSize: 12,
                    color: 'var(--color-text-2)',
                    background: 'var(--color-surface-2)',
                    border: '0.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer', lineHeight: 1.4,
                    transition: 'background 0.1s',
                  }}>
                    {ex}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <p style={{ fontSize: 10, color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
                  Задачи ({tasks.length})
                </p>
                {tasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    selected={selectedTask?.id === task.id}
                    onSelect={setSelectedTask}
                  />
                ))}
              </>
            )}
          </div>
        </aside>

        {/* Main viewer */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--color-surface)' }}>
          <DiagramViewer task={selectedTask} />
        </main>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ flex: 1 }}>
      <label style={{ fontSize: 11, color: 'var(--color-text-3)', display: 'block', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function pluralTasks(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'задача'
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'задачи'
  return 'задач'
}
